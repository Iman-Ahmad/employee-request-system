-- CreateIndex
CREATE INDEX "Request_executorId_idx" ON "Request"("executorId");

-- CreateIndex
CREATE INDEX "Request_status_idx" ON "Request"("status");

-- CreateIndex
CREATE INDEX "Request_deadline_idx" ON "Request"("deadline");

-- CreateIndex
CREATE INDEX "Request_executorId_status_deadline_idx" ON "Request"("executorId", "status", "deadline");
