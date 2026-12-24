-- CreateTable
CREATE TABLE `solar_designs` (
    `id` VARCHAR(30) NOT NULL,
    `userId` VARCHAR(30) NOT NULL,
    `title` VARCHAR(180) NOT NULL DEFAULT 'تصميم جديد',
    `scenario` ENUM('ECONOMY', 'BALANCED', 'HIGH_RELIABILITY') NOT NULL DEFAULT 'BALANCED',
    `status` VARCHAR(20) NOT NULL DEFAULT 'draft',
    `currency` ENUM('USD', 'ILS', 'JOD') NOT NULL DEFAULT 'JOD',
    `location` JSON NOT NULL,
    `loads` JSON NOT NULL,
    `summary` JSON NOT NULL,
    `costs` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `solar_designs_userId_updatedAt_idx`(`userId`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `solar_designs` ADD CONSTRAINT `solar_designs_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
