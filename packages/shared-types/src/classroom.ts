export const CLASSROOM_LIMITS = {
	MAX_ACTIVE_CLASSES_PER_TEACHER: 8,
	MAX_ACTIVE_COURSES_PER_TEACHER: 30,
	MAX_COURSES_PER_CLASSROOM: 15,
	MAX_STUDENTS_PER_CLASSROOM: 50,
	MAX_STUDENTS_PER_COURSE: 50,
} as const;

export interface ClassroomLimits {
	maxClasses: number;
	currentActiveClasses: number;
	maxTotalCourses: number;
	currentActiveCourses: number;
	maxStudentsPerClass: number;
	maxCoursesPerClass: number;
	maxStudentsPerCourse: number;
}


export interface StudentDto {
	id: number;
	uuid: string;
	firstName: string;
	lastName: string;
	login: string;
	createdAt?: string;
	_count?: {
		passedQuizes: number;
	};
}

export interface CourseUserSummary {
	id: number;
	uuid: string;
	firstName: string | null;
	lastName: string | null;
	login: string;
	email?: string;
}

export type CourseInvitationStatus =
	| "PENDING"
	| "ACCEPTED"
	| "REJECTED"
	| "CANCELED"
	| "EXPIRED";

export interface CourseInvitationDto {
	id: number;
	uuid: string;
	token: string;
	courseId?: number;
	course?: {
		id: number;
		uuid: string;
		name: string;
		classroom?: {
			id: number;
			uuid: string;
			name: string;
		};
	};
	sender?: CourseUserSummary;
	receiver?: CourseUserSummary | null;
	invitedEmail?: string | null;
	invitedLogin?: string | null;
	status: CourseInvitationStatus;
	expiresAt: string;
	createdAt: string;
}

export interface AssignedCourseSummaryDto {
	id: number;
	uuid: string;
	name: string;
	isActive: boolean;
	createdAt: string;
	classroom: {
		id: number;
		uuid: string;
		name: string;
	};
	creator: {
		id: number;
		uuid: string;
		firstName: string | null;
		lastName: string | null;
		login: string;
		email?: string;
	};
	_count: {
		students: number;
		rooms: number;
	};
}

export interface CourseDto {
	id: number;
	uuid: string;
	name: string;
	isActive: boolean;
	isArchived: boolean;
	createdAt: string;
	classroomId?: number;
	creatorId?: number;
	teacherId?: number;
	creator?: CourseUserSummary;
	teacher?: CourseUserSummary;
	invitations?: CourseInvitationDto[];
	classroom?: {
		id: number;
		uuid: string;
		name: string;
		students?: StudentDto[];
	};
	students?: StudentDto[];
	_count?: {
		students: number;
		rooms: number;
	};
}

export interface ClassroomDto {
	id: number;
	uuid: string;
	name: string;
	isActive: boolean;
	isArchived: boolean;
	createdAt: string;
	updatedAt: string;
	students?: StudentDto[];
	courses?: CourseDto[];
	_count?: {
		students: number;
		courses: number;
	};
}

export type GradeLevelKey = "high" | "sufficient" | "medium" | "initial";

export interface StudentGradeLevelDto {
	key: GradeLevelKey;
	label: string;
	range: string;
	count: number;
	percentage: number;
}

export interface StudentCourseBreakdownDto {
	courseUuid: string | null;
	courseName: string;
	testsCount: number;
	averageGrade: number;
	accuracyPercentage: number;
}

export interface StudentAnalyticsHistoryItemDto {
	id: number;
	uuid: string;
	resultUuid?: string;
	roomUuid?: string;
	date: string;
	fullDate: string;
	joinTime: string;
	joinedAt: string;
	score: number;
	grade: number;
	correctAnswersCount: number;
	totalQuestionsCount: number;
	accuracyPercentage: number;
	quizTitle: string;
	quizCoverImage: string | null;
	courseUuid: string | null;
	courseName: string;
}

export interface StudentAnalyticsDto {
	student: {
		id: number;
		uuid: string;
		firstName: string;
		lastName: string;
		login: string;
		classroomName: string;
		classroomId: number;
		classroomUuid: string;
		courses?: Array<{ id: number; uuid: string; name: string }>;
	};
	stats: {
		totalTests: number;
		averageGrade: number;
		accuracyPercentage: number;
		totalCorrectAnswers: number;
		totalQuestions: number;
		bestGrade: number;
		lowestGrade: number;
		gradeTrend: number | null;
	};
	charts: {
		progress: {
			categories: string[];
			dates: string[];
			grades: number[];
			scores: number[];
			quizTitles: string[];
			accuracies: number[];
			courseNames: string[];
		};
		distribution: {
			labels: string[];
			series: number[];
			levels: StudentGradeLevelDto[];
		};
	};
	courseBreakdown: StudentCourseBreakdownDto[];
	history: StudentAnalyticsHistoryItemDto[];
}

export interface StudentDashboardDto {
	student: {
		id: number;
		uuid: string;
		firstName: string;
		lastName: string;
		login: string;
		classroomName: string;
		teacherName: string;
	};
	stats: {
		totalQuizzesPassed: number;
		averageGrade: number;
		accuracyPercentage: number;
		coursesCount: number;
	};
	recentResults: Array<{
		id: number;
		uuid: string;
		resultUuid?: string;
		date: string;
		joinTime: string;
		joinedAt: string;
		score: number;
		grade: number;
		correctAnswersCount: number;
		totalQuestionsCount: number;
		accuracyPercentage: number;
		quizTitle: string;
		quizCoverImage: string | null;
		courseUuid: string | null;
		courseName: string;
	}>;
	courses: Array<{
		id: number;
		uuid: string;
		name: string;
		roomsCount: number;
	}>;
}

export interface VerifyInvitationResponseDto {
	isValid: boolean;
	courseName: string;
	classroomName: string;
	senderName: string;
	invitedEmail: string | null;
	invitedLogin: string | null;
}

export interface ClassmateSummaryDto {
	uuid: string;
	firstName: string;
	lastName: string;
	createdAt: string;
	isMe: boolean;
	totalQuizzesPassed: number;
}

export interface StudentClassroomDetailsDto {
	id: number;
	uuid: string;
	name: string;
	teacher: {
		id: number;
		firstName: string | null;
		lastName: string | null;
	};
	courses: Array<{
		id: number;
		uuid: string;
		name: string;
	}>;
	classmates: ClassmateSummaryDto[];
}

export interface ClassmateProfileDto {
	uuid: string;
	firstName: string;
	lastName: string;
	createdAt: string;
	classroomName: string;
	stats: {
		totalQuizzesPassed: number;
	};
}

export interface ClassroomPerformanceStudentDto {
	uuid: string;
	firstName: string;
	lastName: string;
	login: string;
	passedTests: number;
	averageGrade: number;
	accuracyPercentage: number;
}

export interface ClassroomPerformanceDto {
	summary: {
		totalStudents: number;
		activeStudents: number;
		totalPassedTests: number;
		averageGrade: number;
		accuracyPercentage: number;
		totalCourses: number;
		totalSessions: number;
	};
	students: ClassroomPerformanceStudentDto[];
}

