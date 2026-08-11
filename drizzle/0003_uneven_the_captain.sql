CREATE TABLE `project_benefits` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`title` text NOT NULL,
	`indicator` text NOT NULL,
	`baseline` text NOT NULL,
	`target` text NOT NULL,
	`current_value` text DEFAULT '' NOT NULL,
	`measurement_at` text,
	`owner_id` integer,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_project_benefits_project` ON `project_benefits` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_decisions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`title` text NOT NULL,
	`rationale` text NOT NULL,
	`alternatives` text DEFAULT '' NOT NULL,
	`impacts` text DEFAULT '' NOT NULL,
	`decided_by` integer NOT NULL,
	`decided_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`decided_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_project_decisions_project_date` ON `project_decisions` (`project_id`,`decided_at`);--> statement-breakpoint
CREATE TABLE `project_dependencies` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`depends_on_project_id` integer NOT NULL,
	`dependency_type` text DEFAULT 'FINISH_TO_START' NOT NULL,
	`description` text NOT NULL,
	`critical` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`depends_on_project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_project_dependencies_unique` ON `project_dependencies` (`project_id`,`depends_on_project_id`);--> statement-breakpoint
CREATE INDEX `idx_project_dependencies_target` ON `project_dependencies` (`depends_on_project_id`);--> statement-breakpoint
CREATE TABLE `project_lessons` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`phase` text NOT NULL,
	`title` text NOT NULL,
	`event` text DEFAULT '' NOT NULL,
	`recommendation` text NOT NULL,
	`applicability` text DEFAULT '' NOT NULL,
	`validated_by` integer,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`validated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_project_lessons_project_phase` ON `project_lessons` (`project_id`,`phase`);--> statement-breakpoint
CREATE TABLE `project_management_profiles` (
	`project_id` integer PRIMARY KEY NOT NULL,
	`complexity` text DEFAULT 'MEDIUM' NOT NULL,
	`theory_change_json` text DEFAULT '{}' NOT NULL,
	`business_case_json` text DEFAULT '{}' NOT NULL,
	`portfolio_weights_json` text DEFAULT '{}' NOT NULL,
	`portfolio_scores_json` text DEFAULT '{}' NOT NULL,
	`planned_value_cents` integer DEFAULT 0 NOT NULL,
	`earned_value_cents` integer DEFAULT 0 NOT NULL,
	`actual_cost_cents` integer DEFAULT 0 NOT NULL,
	`optimistic_days` integer DEFAULT 30 NOT NULL,
	`likely_days` integer DEFAULT 60 NOT NULL,
	`pessimistic_days` integer DEFAULT 120 NOT NULL,
	`simulation_json` text DEFAULT '{}' NOT NULL,
	`reference_class_json` text DEFAULT '{}' NOT NULL,
	`premortem_summary` text DEFAULT '' NOT NULL,
	`capacity_hours` integer DEFAULT 0 NOT NULL,
	`updated_by` integer,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `project_resource_allocations` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`resource_name` text NOT NULL,
	`resource_type` text DEFAULT 'TEAM' NOT NULL,
	`capacity_hours` integer NOT NULL,
	`allocated_hours` integer NOT NULL,
	`period` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_project_resources_project_period` ON `project_resource_allocations` (`project_id`,`period`);--> statement-breakpoint
CREATE TABLE `project_risks` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`title` text NOT NULL,
	`cause` text DEFAULT '' NOT NULL,
	`consequence` text DEFAULT '' NOT NULL,
	`probability` integer DEFAULT 1 NOT NULL,
	`impact` integer DEFAULT 1 NOT NULL,
	`trigger` text DEFAULT '' NOT NULL,
	`response` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'OPEN' NOT NULL,
	`owner_id` integer,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_project_risks_project_status` ON `project_risks` (`project_id`,`status`);--> statement-breakpoint
CREATE TABLE `project_sispro_links` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`number` text NOT NULL,
	`description` text NOT NULL,
	`created_by` integer NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_project_sispro_unique` ON `project_sispro_links` (`project_id`,`number`);--> statement-breakpoint
CREATE INDEX `idx_project_sispro_project` ON `project_sispro_links` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_stage_gates` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`name` text NOT NULL,
	`status` text DEFAULT 'PENDING' NOT NULL,
	`readiness` integer DEFAULT 0 NOT NULL,
	`decision` text DEFAULT '' NOT NULL,
	`due_at` text,
	`owner_id` integer,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_project_stage_gates_project` ON `project_stage_gates` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_stakeholders` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` integer NOT NULL,
	`name` text NOT NULL,
	`group_name` text DEFAULT '' NOT NULL,
	`power` integer DEFAULT 1 NOT NULL,
	`interest` integer DEFAULT 1 NOT NULL,
	`position` text DEFAULT 'NEUTRAL' NOT NULL,
	`engagement_plan` text DEFAULT '' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_project_stakeholders_project` ON `project_stakeholders` (`project_id`);--> statement-breakpoint
ALTER TABLE `projects` ADD `baseline_deadline_at` text;
--> statement-breakpoint
UPDATE `projects` SET `baseline_deadline_at`=`deadline_at` WHERE `baseline_deadline_at` IS NULL;
--> statement-breakpoint
PRAGMA optimize;
