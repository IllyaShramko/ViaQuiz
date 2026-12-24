import { baseApi } from '../../../shared/api/base-api';
import type {
  CourseDto,
  StudentDashboardDto,
  StudentAnalyticsDto,
  StudentClassroomDetailsDto,
  ClassmateProfileDto,
} from '@viaquiz/shared-types';

export interface StudentLoginRequest {
  login: string;
  password: string;
}

export interface StudentLoginResponse {
  token: string;
  student: {
    id: number;
    uuid: string;
    firstName: string;
    lastName: string;
    login: string;
    classroomId: number;
    classroomName: string;
  };
}

export interface StudentResultsResponse {
  results: Array<{
    id: number;
    uuid: string;
    resultUuid?: string;
    date: string;
    fullDate: string;
    joinTime: string;
    joinedAt: string;
    score: number;
    grade: number;
    correctAnswersCount: number;
    totalQuestionsCount: number;
    quizTitle: string;
    quizCoverImage: string | null;
    courseName: string;
  }>;
  total: number;
}

export interface GetStudentResultsParams {
  take?: number;
  skip?: number;
  from?: string;
  to?: string;
}

export interface GetStudentAnalyticsParams {
  from?: string;
  to?: string;
  courseUuid?: string;
}

export interface StudentMeResponse {
  id: number;
  uuid: string;
  firstName: string;
  lastName: string;
  login: string;
  classroom?: {
    id: number;
    uuid: string;
    name: string;
  };
}

export const studentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    studentLogin: builder.mutation<StudentLoginResponse, StudentLoginRequest>({
      query: (body) => ({
        url: '/students/login',
        method: 'POST',
        body,
      }),
    }),

    getStudentDashboard: builder.query<StudentDashboardDto, void>({
      query: () => '/students/dashboard',
      providesTags: ['Student'],
    }),

    getStudentAnalytics: builder.query<StudentAnalyticsDto, GetStudentAnalyticsParams | void>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params?.from) searchParams.set('from', params.from);
        if (params?.to) searchParams.set('to', params.to);
        if (params?.courseUuid) searchParams.set('courseUuid', params.courseUuid);
        const qs = searchParams.toString();
        return `/students/analytics${qs ? `?${qs}` : ''}`;
      },
      providesTags: ['Student'],
    }),

    getStudentMe: builder.query<StudentMeResponse, void>({
      query: () => '/students/me',
      providesTags: ['Student'],
    }),

    getStudentResults: builder.query<StudentResultsResponse, GetStudentResultsParams | void>({
      query: (params) => {
        const take = params?.take ?? 20;
        const skip = params?.skip ?? 0;
        const searchParams = new URLSearchParams({
          take: String(take),
          skip: String(skip),
        });
        if (params?.from) searchParams.set('from', params.from);
        if (params?.to) searchParams.set('to', params.to);
        return `/students/results?${searchParams.toString()}`;
      },
      providesTags: ['Student'],
    }),

    getStudentCourses: builder.query<CourseDto[], void>({
      query: () => '/students/courses',
      providesTags: ['Student'],
    }),

    getStudentClassroom: builder.query<StudentClassroomDetailsDto, void>({
      query: () => '/students/classroom',
      providesTags: ['Student'],
    }),

    getClassmateProfile: builder.query<ClassmateProfileDto, string>({
      query: (uuid) => `/students/classmates/${uuid}`,
      providesTags: ['Student'],
    }),
  }),
});

export const {
  useStudentLoginMutation,
  useGetStudentDashboardQuery,
  useGetStudentAnalyticsQuery,
  useGetStudentMeQuery,
  useGetStudentResultsQuery,
  useGetStudentCoursesQuery,
  useGetStudentClassroomQuery,
  useGetClassmateProfileQuery,
} = studentsApi;

