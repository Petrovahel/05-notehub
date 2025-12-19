//Створіть та винесіть інтерфейс Note для типізації однієї нотатки у файл src/types/note.ts
//  і використовуйте його у компонентах.
//Загальні інтерфейси, які пов’язані з сутністю нотаток (Note, NoteTag) мають бути у файлі — src/types/note.ts.

export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
    tag: string;
}
