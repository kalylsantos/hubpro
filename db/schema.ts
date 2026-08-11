import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const timestamps = {
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
};

export const departments = sqliteTable("departments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  parentId: integer("parent_id"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
}, t => [uniqueIndex("idx_departments_slug").on(t.slug), index("idx_departments_active").on(t.active)]);

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  externalId: text("external_id"),
  email: text("email").notNull(),
  name: text("name").notNull(),
  role: text("role", { enum: ["ADMIN","DIRECTOR","MANAGER","AUDITOR","MEMBER","OBSERVER"] }).notNull().default("OBSERVER"),
  departmentId: integer("department_id").references(() => departments.id),
  status: text("status", { enum: ["INVITED","ACTIVE","SUSPENDED"] }).notNull().default("INVITED"),
  lastLoginAt: text("last_login_at"),
  ...timestamps,
}, t => [uniqueIndex("idx_users_email").on(t.email), uniqueIndex("idx_users_external_id").on(t.externalId), index("idx_users_status_role").on(t.status, t.role), index("idx_users_department").on(t.departmentId)]);

export const userPreferences = sqliteTable("user_preferences", {
  userId: integer("user_id").primaryKey().references(() => users.id),
  theme: text("theme", { enum: ["LIGHT","DARK","SYSTEM"] }).notNull().default("SYSTEM"),
  density: text("density", { enum: ["COMFORTABLE","COMPACT"] }).notNull().default("COMFORTABLE"),
  defaultSection: text("default_section").notNull().default("Visão geral"),
  projectView: text("project_view", { enum: ["GRADE","TABELA","KANBAN"] }).notNull().default("GRADE"),
  emailNotifications: integer("email_notifications", { mode: "boolean" }).notNull().default(true),
  deadlineAlerts: integer("deadline_alerts", { mode: "boolean" }).notNull().default(true),
  reducedMotion: integer("reduced_motion", { mode: "boolean" }).notNull().default(false),
  timezone: text("timezone").notNull().default("America/Sao_Paulo"),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull(), title: text("title").notNull(), summary: text("summary").notNull().default(""),
  departmentId: integer("department_id").notNull().references(() => departments.id), ownerId: integer("owner_id").notNull().references(() => users.id),
  phase: text("phase", { enum: ["SUBMISSION","VALIDATION","PLANNING","EXECUTION","COMPLETED","ARCHIVED"] }).notNull().default("SUBMISSION"),
  health: text("health", { enum: ["GREEN","AMBER","RED"] }).notNull().default("GREEN"), priority: text("priority").notNull().default("P3"),
  progress: integer("progress").notNull().default(0), budgetCents: integer("budget_cents").notNull().default(0), spentCents: integer("spent_cents").notNull().default(0),
  startsAt: text("starts_at"), deadlineAt: text("deadline_at"), baselineDeadlineAt: text("baseline_deadline_at"), ods: text("ods"), visibility: text("visibility").notNull().default("INTERNAL"),
  version: integer("version").notNull().default(1), archivedAt: text("archived_at"), ...timestamps,
}, t => [uniqueIndex("idx_projects_code").on(t.code), index("idx_projects_portfolio").on(t.phase, t.health), index("idx_projects_department").on(t.departmentId), index("idx_projects_owner").on(t.ownerId)]);

export const projectMembers = sqliteTable("project_members", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), userId: integer("user_id").notNull().references(() => users.id),
  role: text("role").notNull().default("MEMBER"), status: text("status").notNull().default("ACTIVE"), joinedAt: text("joined_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [uniqueIndex("idx_project_members_unique").on(t.projectId, t.userId), index("idx_project_members_user").on(t.userId)]);

export const projectComments = sqliteTable("project_comments", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), authorId: integer("author_id").notNull().references(() => users.id),
  parentId: integer("parent_id"), content: text("content").notNull(), status: text("status", { enum: ["VISIBLE","HIDDEN","REMOVED"] }).notNull().default("VISIBLE"), ...timestamps,
}, t => [index("idx_project_comments_project_date").on(t.projectId, t.createdAt), index("idx_project_comments_author").on(t.authorId)]);

export const projectAttachments = sqliteTable("project_attachments", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), uploaderId: integer("uploader_id").notNull().references(() => users.id),
  objectKey: text("object_key").notNull(), filename: text("filename").notNull(), contentType: text("content_type").notNull(), sizeBytes: integer("size_bytes").notNull(), description: text("description").notNull().default(""), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [uniqueIndex("idx_project_attachments_object_key").on(t.objectKey), index("idx_project_attachments_project_date").on(t.projectId, t.createdAt)]);

export const projectMapFeatures = sqliteTable("project_map_features", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), creatorId: integer("creator_id").notNull().references(() => users.id),
  type: text("type", { enum: ["POINT","REGION"] }).notNull(), title: text("title").notNull(), description: text("description").notNull().default(""), x: integer("x").notNull(), y: integer("y").notNull(), width: integer("width").notNull().default(0), height: integer("height").notNull().default(0), color: text("color").notNull().default("#275bd7"), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_map_features_project").on(t.projectId)]);

export const projectPagePreferences = sqliteTable("project_page_preferences", {
  projectId: integer("project_id").notNull().references(() => projects.id), userId: integer("user_id").notNull().references(() => users.id), layoutJson: text("layout_json").notNull(), updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [uniqueIndex("idx_project_page_preferences_user_project").on(t.projectId, t.userId), index("idx_project_page_preferences_user").on(t.userId)]);

export const projectManagementProfiles = sqliteTable("project_management_profiles", {
  projectId: integer("project_id").primaryKey().references(() => projects.id), complexity: text("complexity").notNull().default("MEDIUM"),
  theoryChangeJson: text("theory_change_json").notNull().default("{}"), businessCaseJson: text("business_case_json").notNull().default("{}"), portfolioWeightsJson: text("portfolio_weights_json").notNull().default("{}"), portfolioScoresJson: text("portfolio_scores_json").notNull().default("{}"),
  plannedValueCents: integer("planned_value_cents").notNull().default(0), earnedValueCents: integer("earned_value_cents").notNull().default(0), actualCostCents: integer("actual_cost_cents").notNull().default(0),
  optimisticDays: integer("optimistic_days").notNull().default(30), likelyDays: integer("likely_days").notNull().default(60), pessimisticDays: integer("pessimistic_days").notNull().default(120), simulationJson: text("simulation_json").notNull().default("{}"), referenceClassJson: text("reference_class_json").notNull().default("{}"), premortemSummary: text("premortem_summary").notNull().default(""), capacityHours: integer("capacity_hours").notNull().default(0), updatedBy: integer("updated_by").references(() => users.id), updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const projectSisproLinks = sqliteTable("project_sispro_links", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), number: text("number").notNull(), description: text("description").notNull(), createdBy: integer("created_by").notNull().references(() => users.id), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [uniqueIndex("idx_project_sispro_unique").on(t.projectId,t.number), index("idx_project_sispro_project").on(t.projectId)]);

export const projectStageGates = sqliteTable("project_stage_gates", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), name: text("name").notNull(), status: text("status").notNull().default("PENDING"), readiness: integer("readiness").notNull().default(0), decision: text("decision").notNull().default(""), dueAt: text("due_at"), ownerId: integer("owner_id").references(() => users.id), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_stage_gates_project").on(t.projectId)]);

export const projectBenefits = sqliteTable("project_benefits", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), title: text("title").notNull(), indicator: text("indicator").notNull(), baseline: text("baseline").notNull(), target: text("target").notNull(), currentValue: text("current_value").notNull().default(""), measurementAt: text("measurement_at"), ownerId: integer("owner_id").references(() => users.id), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_benefits_project").on(t.projectId)]);

export const projectRisks = sqliteTable("project_risks", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), title: text("title").notNull(), cause: text("cause").notNull().default(""), consequence: text("consequence").notNull().default(""), probability: integer("probability").notNull().default(1), impact: integer("impact").notNull().default(1), trigger: text("trigger").notNull().default(""), response: text("response").notNull().default(""), status: text("status").notNull().default("OPEN"), ownerId: integer("owner_id").references(() => users.id), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_risks_project_status").on(t.projectId,t.status)]);

export const projectDecisions = sqliteTable("project_decisions", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), title: text("title").notNull(), rationale: text("rationale").notNull(), alternatives: text("alternatives").notNull().default(""), impacts: text("impacts").notNull().default(""), decidedBy: integer("decided_by").notNull().references(() => users.id), decidedAt: text("decided_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_decisions_project_date").on(t.projectId,t.decidedAt)]);

export const projectStakeholders = sqliteTable("project_stakeholders", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), name: text("name").notNull(), groupName: text("group_name").notNull().default(""), power: integer("power").notNull().default(1), interest: integer("interest").notNull().default(1), position: text("position").notNull().default("NEUTRAL"), engagementPlan: text("engagement_plan").notNull().default(""), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_stakeholders_project").on(t.projectId)]);

export const projectLessons = sqliteTable("project_lessons", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), phase: text("phase").notNull(), title: text("title").notNull(), event: text("event").notNull().default(""), recommendation: text("recommendation").notNull(), applicability: text("applicability").notNull().default(""), validatedBy: integer("validated_by").references(() => users.id), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_lessons_project_phase").on(t.projectId,t.phase)]);

export const projectDependencies = sqliteTable("project_dependencies", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), dependsOnProjectId: integer("depends_on_project_id").notNull().references(() => projects.id), dependencyType: text("dependency_type").notNull().default("FINISH_TO_START"), description: text("description").notNull(), critical: integer("critical", { mode:"boolean" }).notNull().default(false), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [uniqueIndex("idx_project_dependencies_unique").on(t.projectId,t.dependsOnProjectId), index("idx_project_dependencies_target").on(t.dependsOnProjectId)]);

export const projectResourceAllocations = sqliteTable("project_resource_allocations", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), resourceName: text("resource_name").notNull(), resourceType: text("resource_type").notNull().default("TEAM"), capacityHours: integer("capacity_hours").notNull(), allocatedHours: integer("allocated_hours").notNull(), period: text("period").notNull(), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_project_resources_project_period").on(t.projectId,t.period)]);

export const approvals = sqliteTable("approvals", {
  id: integer("id").primaryKey({ autoIncrement: true }), projectId: integer("project_id").notNull().references(() => projects.id), type: text("type").notNull(), level: text("level").notNull(),
  status: text("status", { enum: ["PENDING","APPROVED","REJECTED","CHANGES_REQUESTED"] }).notNull().default("PENDING"), requesterId: integer("requester_id").notNull().references(() => users.id), reviewerId: integer("reviewer_id").references(() => users.id),
  gravity: integer("gravity").notNull().default(1), urgency: integer("urgency").notNull().default(1), tendency: integer("tendency").notNull().default(1), opinion: text("opinion"), decidedAt: text("decided_at"), ...timestamps,
}, t => [index("idx_approvals_queue").on(t.status, t.level), index("idx_approvals_project").on(t.projectId)]);

export const ideas = sqliteTable("ideas", {
  id: integer("id").primaryKey({ autoIncrement: true }), title: text("title").notNull(), summary: text("summary").notNull(), authorId: integer("author_id").notNull().references(() => users.id), departmentId: integer("department_id").notNull().references(() => departments.id),
  status: text("status").notNull().default("OPEN"), ods: text("ods"), gutScore: integer("gut_score").notNull().default(0), votesCount: integer("votes_count").notNull().default(0), moderationStatus: text("moderation_status").notNull().default("PENDING"), ...timestamps,
}, t => [index("idx_ideas_status").on(t.status, t.moderationStatus), index("idx_ideas_author").on(t.authorId)]);

export const moderationItems = sqliteTable("moderation_items", {
  id: integer("id").primaryKey({ autoIncrement: true }), entityType: text("entity_type").notNull(), entityId: integer("entity_id").notNull(), reason: text("reason").notNull(),
  status: text("status", { enum: ["OPEN","APPROVED","REJECTED","ESCALATED"] }).notNull().default("OPEN"), reporterId: integer("reporter_id").references(() => users.id), moderatorId: integer("moderator_id").references(() => users.id), resolution: text("resolution"), resolvedAt: text("resolved_at"), ...timestamps,
}, t => [index("idx_moderation_queue").on(t.status, t.entityType)]);

export const auditLogs = sqliteTable("audit_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }), actorId: integer("actor_id").references(() => users.id), action: text("action").notNull(), entityType: text("entity_type").notNull(), entityId: text("entity_id"),
  metadataJson: text("metadata_json").notNull().default("{}"), ipHash: text("ip_hash"), createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_audit_entity").on(t.entityType, t.entityId), index("idx_audit_actor_date").on(t.actorId, t.createdAt)]);

export const systemSettings = sqliteTable("system_settings", {
  key: text("key").primaryKey(), valueJson: text("value_json").notNull(), category: text("category").notNull().default("GENERAL"), description: text("description"), updatedBy: integer("updated_by").references(() => users.id), updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, t => [index("idx_settings_category").on(t.category)]);

export const integrations = sqliteTable("integrations", {
  id: integer("id").primaryKey({ autoIncrement: true }), key: text("key").notNull(), name: text("name").notNull(), status: text("status").notNull().default("DISABLED"), configJson: text("config_json").notNull().default("{}"), lastCheckAt: text("last_check_at"), updatedBy: integer("updated_by").references(() => users.id), ...timestamps,
}, t => [uniqueIndex("idx_integrations_key").on(t.key)]);
