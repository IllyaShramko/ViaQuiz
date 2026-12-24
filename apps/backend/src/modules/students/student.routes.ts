import { Router } from "express";
import { authenticate, authorizeRoles } from "../../middlewares/authMiddleware";
import { validateBody } from "../../middlewares/validateMiddleware";
import { StudentController } from "./student.controller";
import { studentLoginSchema } from "./student.schema";

export const studentRouter: Router = Router();

// Public student login
studentRouter.post(
	"/login",
	validateBody(studentLoginSchema),
	StudentController.login,
);

// Protected student routes
studentRouter.use(authenticate, authorizeRoles("STUDENT"));
studentRouter.get("/me", StudentController.getMe);
studentRouter.get("/dashboard", StudentController.getDashboard);
studentRouter.get("/analytics", StudentController.getAnalytics);
studentRouter.get("/results", StudentController.getResults);
studentRouter.get("/courses", StudentController.getCourses);
studentRouter.get("/classroom", StudentController.getClassroom);
studentRouter.get("/classmates/:uuid", StudentController.getClassmateProfile);

