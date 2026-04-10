type Todo = {
    id          : string;
    createdBy   : string;
    name        : string;
    description : string;
    childTodo?: {
        id          : string;
        name        : string;
        description : string;
        progress   ?: number;
        isComplete  : boolean;
    }[];
    progress  ?: number;
    type       : TodoType;
    major      : TodoMajor;
    isComplete : boolean;
    date       : Date;
    createdAt ?: Date;
    updatedAt ?: Date;
}

enum TodoType {
    MONO_TASK    = "Việc đơn lẻ",   // Một việc cần hoàn thành
    TARGET       = "Mục tiêu",      // Một mục tiêu cần đạt được (có theo dõi quá trình theo %)
    COMPLEX_TASK = "Việc phức tạp" // Mục tiêu phức tạp cần chia nhỏ (cần hoàn thành tất cả nhiệm vụ con để hoàn thành mục tiêu)
}

enum TodoMajor {
    ASAP       = "Càng sớm càng tốt",
    URGENT     = "Cấp thiết",
    SHORT_TERM = "Ngắn hạn",
    LONG_TERM  = "Dài hạn",
}

export type {
    Todo,
    TodoType,
    TodoMajor
};
