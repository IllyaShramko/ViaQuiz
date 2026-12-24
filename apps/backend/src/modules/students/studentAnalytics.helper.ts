import type {
	GradeLevelKey,
	StudentAnalyticsDto,
	StudentAnalyticsHistoryItemDto,
	StudentCourseBreakdownDto,
	StudentGradeLevelDto,
} from "@viaquiz/shared-types";
import { BadRequestError } from "../../errors/customErrors";
import type { RawParticipantResult } from "./types/students.types";

const GRADE_LEVEL_DEFINITIONS: Array<{
	key: GradeLevelKey;
	label: string;
	range: string;
	matches: (grade: number) => boolean;
}> = [
	{
		key: "high",
		label: "Високий",
		range: "10–12",
		matches: (grade) => grade >= 10,
	},
	{
		key: "sufficient",
		label: "Достатній",
		range: "7–9",
		matches: (grade) => grade >= 7 && grade <= 9,
	},
	{
		key: "medium",
		label: "Середній",
		range: "4–6",
		matches: (grade) => grade >= 4 && grade <= 6,
	},
	{
		key: "initial",
		label: "Початковий",
		range: "1–3",
		matches: (grade) => grade <= 3,
	},
];

export function computeGrade12(
	correctAnswersCount: number,
	totalQuestionsCount: number,
): number {
	const maxQuestions = totalQuestionsCount || 1;
	const grade12 = Math.round((correctAnswersCount / maxQuestions) * 12);
	return Math.max(1, Math.min(12, grade12 || 1));
}

export function computeAccuracyPercentage(
	correctAnswersCount: number,
	totalQuestionsCount: number,
): number {
	if (totalQuestionsCount <= 0) return 0;
	return Math.round((correctAnswersCount / totalQuestionsCount) * 100);
}

export function parseAnalyticsDateFilter(filter?: {
	from?: string | undefined;
	to?: string | undefined;
}): {
	fromDate?: Date;
	toDate?: Date;
} {
	const parsed: { fromDate?: Date; toDate?: Date } = {};

	if (filter?.from) {
		const fromDate = new Date(filter.from);
		if (Number.isNaN(fromDate.getTime())) {
			throw new BadRequestError("Некоректна початкова дата");
		}
		parsed.fromDate = fromDate;
	}

	if (filter?.to) {
		const toDate = new Date(
			filter.to.includes("T") ? filter.to : `${filter.to}T23:59:59.999Z`,
		);
		if (Number.isNaN(toDate.getTime())) {
			throw new BadRequestError("Некоректна кінцева дата");
		}
		parsed.toDate = toDate;
	}

	return parsed;
}

interface BuildStudentAnalyticsParams {
	student: {
		id: number;
		uuid: string;
		firstName: string;
		lastName: string;
		login: string;
		classroom: {
			id: number;
			uuid: string;
			name: string;
		};
		courses?: Array<{ id: number; uuid: string; name: string }>;
	};
	allResultsInRange: RawParticipantResult[];
	selectedCourseUuid?: string | undefined;
}

export function buildStudentAnalytics({
	student,
	allResultsInRange,
	selectedCourseUuid,
}: BuildStudentAnalyticsParams): StudentAnalyticsDto {
	const resultsInRange = allResultsInRange || [];

	// Build course breakdown from the full date range so users can still switch courses
	const courseMap = new Map<
		string,
		{
			courseUuid: string | null;
			courseName: string;
			testsCount: number;
			gradeSum: number;
			correctAnswers: number;
			totalQuestions: number;
		}
	>();

	for (const p of resultsInRange) {
		const res = p.result || {
			score: 0,
			correctAnswersCount: 0,
			totalQuestionsCount: 0,
		};
		const courseUuid = p.room?.course?.uuid ?? null;
		const courseName = p.room?.course?.name || "Без курсу";
		const key = courseUuid ?? "__none__";
		const grade = computeGrade12(
			res.correctAnswersCount,
			res.totalQuestionsCount,
		);

		const existing = courseMap.get(key) ?? {
			courseUuid,
			courseName,
			testsCount: 0,
			gradeSum: 0,
			correctAnswers: 0,
			totalQuestions: 0,
		};

		existing.testsCount += 1;
		existing.gradeSum += grade;
		existing.correctAnswers += res.correctAnswersCount;
		existing.totalQuestions += res.totalQuestionsCount;
		courseMap.set(key, existing);
	}

	const courseBreakdown: StudentCourseBreakdownDto[] = Array.from(
		courseMap.values(),
	)
		.map((entry) => ({
			courseUuid: entry.courseUuid,
			courseName: entry.courseName,
			testsCount: entry.testsCount,
			averageGrade: Number((entry.gradeSum / entry.testsCount).toFixed(1)),
			accuracyPercentage: computeAccuracyPercentage(
				entry.correctAnswers,
				entry.totalQuestions,
			),
		}))
		.sort((a, b) => {
			if (b.testsCount !== a.testsCount) {
				return b.testsCount - a.testsCount;
			}
			return a.courseName.localeCompare(b.courseName, "uk");
		});

	const normalizedCourseFilter = selectedCourseUuid?.trim();
	const filteredResults = normalizedCourseFilter
		? resultsInRange.filter((p) => {
				if (normalizedCourseFilter === "none") {
					return !p.room?.course?.uuid;
				}
				return p.room?.course?.uuid === normalizedCourseFilter;
			})
		: resultsInRange;

	let totalCorrectAnswers = 0;
	let totalQuestions = 0;

	const timeline: Array<{
		fullDate: string;
		shortDate: string;
		joinTime: string;
		timestamp: number;
		score: number;
		grade: number;
		accuracyPercentage: number;
		quizTitle: string;
		courseName: string;
	}> = [];

	const history: StudentAnalyticsHistoryItemDto[] = filteredResults.map((p) => {
		const res = p.result || {
			uuid: undefined,
			score: 0,
			correctAnswersCount: 0,
			totalQuestionsCount: 0,
		};
		const dateObj = new Date(p.joinedAt);
		const formattedDate = `${String(dateObj.getDate()).padStart(2, "0")}.${String(
			dateObj.getMonth() + 1,
		).padStart(2, "0")}`;
		const formattedFullDate = dateObj.toISOString().split("T")[0] || "";
		const formattedTime = `${String(dateObj.getHours()).padStart(2, "0")}:${String(
			dateObj.getMinutes(),
		).padStart(2, "0")}`;

		const safeGrade = computeGrade12(
			res.correctAnswersCount,
			res.totalQuestionsCount,
		);
		const accuracyPercentage = computeAccuracyPercentage(
			res.correctAnswersCount,
			res.totalQuestionsCount,
		);
		const quizTitle = p.room?.quiz?.name || "Тест";
		const courseUuid = p.room?.course?.uuid ?? null;
		const courseName = p.room?.course?.name || "Без курсу";

		totalCorrectAnswers += res.correctAnswersCount;
		totalQuestions += res.totalQuestionsCount;

		timeline.push({
			fullDate: formattedFullDate,
			shortDate: formattedDate,
			joinTime: formattedTime,
			timestamp: dateObj.getTime(),
			score: res.score,
			grade: safeGrade,
			accuracyPercentage,
			quizTitle,
			courseName,
		});

		return {
			id: p.id,
			uuid: p.uuid,
			...(p.result?.uuid ? { resultUuid: p.result.uuid } : {}),
			...(p.room?.uuid ? { roomUuid: p.room.uuid } : {}),
			date: formattedDate,
			fullDate: formattedFullDate,
			joinTime: formattedTime,
			joinedAt: dateObj.toISOString(),
			score: res.score,
			grade: safeGrade,
			correctAnswersCount: res.correctAnswersCount,
			totalQuestionsCount: res.totalQuestionsCount,
			accuracyPercentage,
			quizTitle,
			quizCoverImage: p.room?.quiz?.coverImg || null,
			courseUuid,
			courseName,
		};
	});

	timeline.sort((a, b) => a.timestamp - b.timestamp);

	// Disambiguate x-axis labels when multiple tests occurred on the same calendar day
	const dateOccurrences = new Map<string, number>();
	for (const point of timeline) {
		dateOccurrences.set(
			point.shortDate,
			(dateOccurrences.get(point.shortDate) ?? 0) + 1,
		);
	}
	const timelineDates = timeline.map((point) =>
		(dateOccurrences.get(point.shortDate) ?? 0) > 1
			? `${point.shortDate} ${point.joinTime}`
			: point.shortDate,
	);

	const totalTests = history.length;
	const averageGrade =
		totalTests > 0
			? Number(
					(
						history.reduce((sum, item) => sum + item.grade, 0) / totalTests
					).toFixed(1),
				)
			: 0;
	const accuracyPercentage = computeAccuracyPercentage(
		totalCorrectAnswers,
		totalQuestions,
	);
	const bestGrade =
		totalTests > 0 ? Math.max(...history.map((item) => item.grade)) : 0;
	const lowestGrade =
		totalTests > 0 ? Math.min(...history.map((item) => item.grade)) : 0;

	let gradeTrend: number | null = null;
	if (timeline.length >= 2) {
		const mid = Math.floor(timeline.length / 2);
		const earlier = timeline.slice(0, mid);
		const recent = timeline.slice(mid);
		const earlierAvg =
			earlier.reduce((sum, item) => sum + item.grade, 0) / earlier.length;
		const recentAvg =
			recent.reduce((sum, item) => sum + item.grade, 0) / recent.length;
		gradeTrend = Number((recentAvg - earlierAvg).toFixed(1));
	}

	const levels: StudentGradeLevelDto[] = GRADE_LEVEL_DEFINITIONS.map((def) => {
		const count = history.filter((item) => def.matches(item.grade)).length;
		return {
			key: def.key,
			label: def.label,
			range: def.range,
			count,
			percentage: totalTests > 0 ? Math.round((count / totalTests) * 100) : 0,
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
			classroomId: student.classroom.id,
			classroomUuid: student.classroom.uuid,
			courses: (student.courses || []).map((course) => ({
				id: course.id,
				uuid: course.uuid,
				name: course.name,
			})),
		},
		stats: {
			totalTests,
			averageGrade,
			accuracyPercentage,
			totalCorrectAnswers,
			totalQuestions,
			bestGrade,
			lowestGrade,
			gradeTrend,
		},
		charts: {
			progress: {
				categories: timeline.map((t) => t.fullDate),
				dates: timelineDates,
				grades: timeline.map((t) => t.grade),
				scores: timeline.map((t) => t.score),
				quizTitles: timeline.map((t) => t.quizTitle),
				accuracies: timeline.map((t) => t.accuracyPercentage),
				courseNames: timeline.map((t) => t.courseName),
			},
			distribution: {
				labels: levels.map((l) => `${l.label} (${l.range})`),
				series: levels.map((l) => l.count),
				levels,
			},
		},
		courseBreakdown,
		history,
	};
}
