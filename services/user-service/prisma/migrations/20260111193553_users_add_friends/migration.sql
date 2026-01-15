-- CreateTable
CREATE TABLE "_UserAdd" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_UserAdd_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_UserAdd_B_index" ON "_UserAdd"("B");

-- AddForeignKey
ALTER TABLE "_UserAdd" ADD CONSTRAINT "_UserAdd_A_fkey" FOREIGN KEY ("A") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserAdd" ADD CONSTRAINT "_UserAdd_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
