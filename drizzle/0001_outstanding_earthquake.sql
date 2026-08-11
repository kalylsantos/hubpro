CREATE TABLE `user_preferences` (
	`user_id` integer PRIMARY KEY NOT NULL,
	`theme` text DEFAULT 'SYSTEM' NOT NULL,
	`density` text DEFAULT 'COMFORTABLE' NOT NULL,
	`default_section` text DEFAULT 'Visão geral' NOT NULL,
	`project_view` text DEFAULT 'GRADE' NOT NULL,
	`email_notifications` integer DEFAULT true NOT NULL,
	`deadline_alerts` integer DEFAULT true NOT NULL,
	`reduced_motion` integer DEFAULT false NOT NULL,
	`timezone` text DEFAULT 'America/Sao_Paulo' NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
