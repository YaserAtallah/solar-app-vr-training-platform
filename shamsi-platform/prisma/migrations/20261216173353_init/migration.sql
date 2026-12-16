-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(30) NOT NULL,
    `firebaseUid` VARCHAR(128) NULL,
    `email` VARCHAR(191) NOT NULL,
    `name` VARCHAR(160) NOT NULL,
    `phone` VARCHAR(32) NULL,
    `city` VARCHAR(100) NULL,
    `role` ENUM('USER', 'TECHNICIAN', 'TRAINEE', 'ADMIN') NOT NULL DEFAULT 'USER',
    `status` ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_firebaseUid_key`(`firebaseUid`),
    UNIQUE INDEX `users_email_key`(`email`),
    INDEX `users_role_status_idx`(`role`, `status`),
    INDEX `users_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `technicians` (
    `id` VARCHAR(30) NOT NULL,
    `userId` VARCHAR(30) NOT NULL,
    `qualifications` JSON NOT NULL,
    `rating` DOUBLE NOT NULL DEFAULT 0,
    `ratingCount` INTEGER NOT NULL DEFAULT 0,
    `availability` BOOLEAN NOT NULL DEFAULT true,
    `experienceYears` INTEGER NOT NULL DEFAULT 0,
    `services` JSON NOT NULL,
    `contactFiles` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `technicians_userId_key`(`userId`),
    INDEX `technicians_availability_rating_idx`(`availability`, `rating`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `devices` (
    `id` VARCHAR(30) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `watts` DOUBLE NOT NULL,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `hours` DOUBLE NOT NULL,
    `dailyWh` DOUBLE NOT NULL,
    `createdById` VARCHAR(30) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `devices_createdAt_idx`(`createdAt`),
    INDEX `devices_name_idx`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `solar_calculations` (
    `id` VARCHAR(30) NOT NULL,
    `userId` VARCHAR(30) NOT NULL,
    `dailyWh` DOUBLE NOT NULL,
    `monthlyWh` DOUBLE NOT NULL,
    `systemSizeKW` DOUBLE NOT NULL,
    `panelCount` INTEGER NOT NULL,
    `inverterCapacity` DOUBLE NOT NULL,
    `batteryCapacity` DOUBLE NOT NULL,
    `estimatedCost` DOUBLE NOT NULL,
    `currency` ENUM('USD', 'ILS', 'JOD') NOT NULL DEFAULT 'USD',
    `devices` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `solar_calculations_userId_createdAt_idx`(`userId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `quote_requests` (
    `id` VARCHAR(30) NOT NULL,
    `userId` VARCHAR(30) NOT NULL,
    `solarCalculationId` VARCHAR(30) NULL,
    `title` VARCHAR(180) NOT NULL,
    `description` TEXT NULL,
    `systemSizeKW` DOUBLE NOT NULL,
    `city` VARCHAR(100) NULL,
    `status` ENUM('OPEN', 'IN_PROGRESS', 'CLOSED', 'CANCELLED') NOT NULL DEFAULT 'OPEN',
    `desiredDate` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `quote_requests_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `quote_requests_userId_createdAt_idx`(`userId`, `createdAt`),
    INDEX `quote_requests_city_status_idx`(`city`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `quotes` (
    `id` VARCHAR(30) NOT NULL,
    `requestId` VARCHAR(30) NOT NULL,
    `technicianId` VARCHAR(30) NOT NULL,
    `price` DOUBLE NOT NULL,
    `currency` ENUM('USD', 'ILS', 'JOD') NOT NULL DEFAULT 'USD',
    `warrantyMonths` INTEGER NOT NULL DEFAULT 0,
    `installationIncluded` BOOLEAN NOT NULL DEFAULT false,
    `notes` TEXT NULL,
    `status` ENUM('PENDING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN') NOT NULL DEFAULT 'PENDING',
    `clientRating` DOUBLE NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `quotes_technicianId_status_createdAt_idx`(`technicianId`, `status`, `createdAt`),
    INDEX `quotes_requestId_status_idx`(`requestId`, `status`),
    UNIQUE INDEX `quotes_requestId_technicianId_key`(`requestId`, `technicianId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vr_sessions` (
    `id` VARCHAR(30) NOT NULL,
    `userId` VARCHAR(30) NOT NULL,
    `panelCount` INTEGER NOT NULL DEFAULT 0,
    `panelPositions` JSON NOT NULL,
    `efficiencyScore` DOUBLE NOT NULL DEFAULT 0,
    `shadowHits` INTEGER NOT NULL DEFAULT 0,
    `sessionDurationMinutes` INTEGER NOT NULL DEFAULT 0,
    `completed` BOOLEAN NOT NULL DEFAULT false,
    `interactions` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vr_sessions_userId_createdAt_idx`(`userId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `visual_identity` (
    `id` VARCHAR(30) NOT NULL DEFAULT 'default',
    `primaryColor` VARCHAR(7) NOT NULL DEFAULT '#eab308',
    `secondaryColor` VARCHAR(7) NOT NULL DEFAULT '#1e40af',
    `logoUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `fontFamily` VARCHAR(160) NOT NULL DEFAULT 'Tajawal, sans-serif',
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `audit_logs` (
    `id` VARCHAR(30) NOT NULL,
    `actorId` VARCHAR(30) NULL,
    `action` VARCHAR(80) NOT NULL,
    `entity` VARCHAR(80) NOT NULL,
    `entityId` VARCHAR(80) NULL,
    `metadata` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `audit_logs_actorId_createdAt_idx`(`actorId`, `createdAt`),
    INDEX `audit_logs_entity_entityId_idx`(`entity`, `entityId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `technicians` ADD CONSTRAINT `technicians_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `devices` ADD CONSTRAINT `devices_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `solar_calculations` ADD CONSTRAINT `solar_calculations_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `quote_requests` ADD CONSTRAINT `quote_requests_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `quote_requests` ADD CONSTRAINT `quote_requests_solarCalculationId_fkey` FOREIGN KEY (`solarCalculationId`) REFERENCES `solar_calculations`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `quotes` ADD CONSTRAINT `quotes_requestId_fkey` FOREIGN KEY (`requestId`) REFERENCES `quote_requests`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `quotes` ADD CONSTRAINT `quotes_technicianId_fkey` FOREIGN KEY (`technicianId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vr_sessions` ADD CONSTRAINT `vr_sessions_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `audit_logs` ADD CONSTRAINT `audit_logs_actorId_fkey` FOREIGN KEY (`actorId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
