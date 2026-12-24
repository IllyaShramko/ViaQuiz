import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import { UnauthorizedError } from "../../errors/customErrors";
import { StudentRepository } from "./student.repository";
import {
	buildStudentAnalytics,
	computeAccuracyPercentage,
	computeGrade12,
	parseAnalyticsDateFilter,
} from "./studentAnalytics.helper";
import type { StudentServiceContract } from "./types/students.contracts";
import type {
	StudentDetailedResultItem,
} from "./types/students.types";

const JWT_SECRET = env.JWT_SECRET;

export const StudentService: StudentServiceContract = {
	async login(credentials) {
		const studentWithPassword = await StudentRepository.findByLogin(
			credentials.login.trim().toLowerCase(),
		);

		if (!studentWithPassword) {
			throw new UnauthorizedError("Невірний логін або пароль");
		}

		const isPasswordValid = await bcrypt.compare(
			credentials.password,
			studentWithPassword.password,
		);

		if (!isPasswordValid) {
			throw new UnauthorizedError("Невірний логін або пароль");
		}

		const studentName = `${studentWithPassword.firstName} ${studentWithPassword.lastName}`;

		const token = jwt.sign(
			{
				studentId: studentWithPassword.id,
				role: "STUDENT",
				classroomId: studentWithPassword.classroomId,
				login: studentWithPassword.login,
				name: studentName,
			},
			JWT_SECRET,
			{
				expiresIn: "7d",
			},
		);

		const { password: _p, ...student } = studentWithPassword;

		return {
			token,
			student: {
				id: student.id,
				uuid: student.uuid,
				firstName: student.firstName,
				lastName: student.lastName,
				login: student.login,
				classroomId: student.classroomId,
				classroomName: student.classroom.name,
			},
		};
	},

	async getMe(studentId) {
		return await StudentRepository.findById(studentId);
	},

	async getDashboard(studentId) {
		const [student, recentQuizzes, allResultTotals, courses] =
			await Promise.all([
				StudentRepository.findById(studentId),
				StudentRepository.findStudentResults(studentId, 5, 0),
				StudentRepository.findAllStudentResultTotals(studentId),
				StudentRepository.findStudentCourses(studentId),
			]);

		let allGradesSum = 0;
		let allCorrectAnswers = 0;
		let allTotalQuestions = 0;
		let passedCount = 0;

		for (const row of allResultTotals || []) {
			if (!row.result) continue;
			passedCount += 1;
			allGradesSum += computeGrade12(
				row.result.correctAnswersCount,
				row.result.totalQuestionsCount,
			);
			allCorrectAnswers += row.result.correctAnswersCount;
			allTotalQuestions += row.result.totalQuestionsCount;
		}

		const averageGrade =
			passedCount > 0
				? Number((allGradesSum / passedCount).toFixed(1))
				: 0;
		const accuracyPercentage = computeAccuracyPercentage(
			allCorrectAnswers,
			allTotalQuestions,
		);

		const formattedRecent = (recentQuizzes || []).map((p) => {
			const res = p.result || { score: 0, correctAnswersCount: 0, totalQuestionsCount: 0 };
			const dateObj = new Date(p.joinedAt);
			const formattedDate = `${String(dateObj.getDate()).padStart(2, "0")}.${String(dateObj.getMonth() + 1).padStart(2, "0")}`;
			const formattedTime = `${String(dateObj.getHours()).padStart(2, "0")}:${String(dateObj.getMinutes()).padStart(2, "0")}`;
			const safeGrade = computeGrade12(
				res.correctAnswersCount,
				res.totalQuestionsCount,
			);
			const resultAccuracy = computeAccuracyPercentage(
				res.correctAnswersCount,
				res.totalQuestionsCount,
			);

			return {
				id: p.id,
				uuid: p.uuid,
				...(p.result?.uuid ? { resultUuid: p.result.uuid } : {}),
				date: formattedDate,
				joinTime: formattedTime,
				joinedAt: dateObj.toISOString(),
				score: res.score,
				grade: safeGrade,
				correctAnswersCount: res.correctAnswersCount,
				totalQuestionsCount: res.totalQuestionsCount,
				accuracyPercentage: resultAccuracy,
				quizTitle: p.room?.quiz?.name || "Тест",
				quizCoverImage: p.room?.quiz?.coverImg || null,
				courseUuid: p.room?.course?.uuid ?? null,
				courseName: p.room?.course?.name || "Без курсу",
			};
		});

		return {
			student: {
				id: student.id,
				uuid: student.uuid,
				firstName: student.firstName,
				lastName: student.lastName,
				login: student.login,
				classroomName: student.classroom.name,
				teacherName: student.classroom.teacher
					? `${student.classroom.teacher.firstName || ""} ${student.classroom.teacher.lastName || ""}`.trim()
					: "Вчитель",
			},
			stats: {
				totalQuizzesPassed: passedCount,
				averageGrade,
				accuracyPercentage,
				coursesCount: (courses || []).length,
			},
			recentResults: formattedRecent,
			courses: (courses || []).map((c) => ({
				id: c.id,
				uuid: c.uuid,
				name: c.name,
				roomsCount: c._count?.rooms || 0,
			})),
		};
	},

	async getAnalytics(studentId, filter) {
		const { fromDate, toDate } = parseAnalyticsDateFilter(filter);

		const [student, allResultsInRange] = await Promise.all([
			StudentRepository.findById(studentId),
			StudentRepository.findAllStudentResultsForAnalytics(
				studentId,
				fromDate,
				toDate,
			),
		]);

		return buildStudentAnalytics({
			student,
			allResultsInRange,
			selectedCourseUuid: filter?.courseUuid,
		});
	},

	async getResults(studentId, take = 20, skip = 0, from, to) {
		const fromDate = from ? new Date(from) : undefined;
		const toDate = to
			? new Date(to.includes("T") ? to : `${to}T23:59:59.999Z`)
			: undefined;

		const [quizzes, total] = await Promise.all([
			StudentRepository.findStudentResults(studentId, take, skip, fromDate, toDate),
			StudentRepository.countStudentResults(studentId, fromDate, toDate),
		]);

		const results: StudentDetailedResultItem[] = (quizzes || []).map((p) => {
			const res = p.result || { score: 0, correctAnswersCount: 0, totalQuestionsCount: 0, uuid: "" };
			const dateObj = new Date(p.joinedAt);
			const formattedDate = `${String(dateObj.getDate()).padStart(2, "0")}.${String(dateObj.getMonth() + 1).padStart(2, "0")}`;
			const formattedTime = `${String(dateObj.getHours()).padStart(2, "0")}:${String(dateObj.getMinutes()).padStart(2, "0")}`;

			const safeGrade = computeGrade12(
				res.correctAnswersCount,
				res.totalQuestionsCount,
			);

			return {
				id: p.id,
				uuid: p.uuid,
				...(p.result?.uuid ? { resultUuid: p.result.uuid } : {}),
				date: formattedDate,
				fullDate: dateObj.toISOString().split("T")[0] || "",
				joinTime: formattedTime,
				joinedAt: dateObj.toISOString(),
				score: res.score,
				grade: safeGrade,
				correctAnswersCount: res.correctAnswersCount,
				totalQuestionsCount: res.totalQuestionsCount,
				quizTitle: p.room?.quiz?.name || "Тест",
				quizCoverImage: p.room?.quiz?.coverImg || null,
				courseName: p.room?.course?.name || "Загальний тест",
			};
		});

		return {
			results,
			total,
		};
	},

	async getCourses(studentId) {
		return await StudentRepository.findStudentCourses(studentId);
	},

	async getClassroom(studentId) {
		return await StudentRepository.findClassroomDetails(studentId);
	},

	async getClassmateProfile(studentId, classmateUuid) {
		return await StudentRepository.findClassmateProfile(studentId, classmateUuid);
	},
};
