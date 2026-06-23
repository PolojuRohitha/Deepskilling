class Task {
    int taskId;
    String taskName;
    String status;
    Task next;

    Task(int taskId, String taskName, String status) {
        this.taskId = taskId;
        this.taskName = taskName;
        this.status = status;
        this.next = null;
    }
}

public class TaskManagementSystem {

    Task head;

    void addTask(int id, String name, String status) {

        Task newTask = new Task(id, name, status);

        if (head == null) {
            head = newTask;
            return;
        }

        Task temp = head;

        while (temp.next != null) {
            temp = temp.next;
        }

        temp.next = newTask;
    }

    Task searchTask(int id) {

        Task temp = head;

        while (temp != null) {

            if (temp.taskId == id)
                return temp;

            temp = temp.next;
        }

        return null;
    }
    void traverseTasks() {

        if (head == null) {
            System.out.println("No Tasks Found");
            return;
        }

        Task temp = head;

        while (temp != null) {

            System.out.println(
                temp.taskId + " | " +
                temp.taskName + " | " +
                temp.status
            );

            temp = temp.next;
        }
    }

    void deleteTask(int id) {

        if (head == null)
            return;

        if (head.taskId == id) {
            head = head.next;
            return;
        }

        Task temp = head;

        while (temp.next != null &&
               temp.next.taskId != id) {

            temp = temp.next;
        }

        if (temp.next != null) {
            temp.next = temp.next.next;
        }
    }

    public static void main(String[] args) {

        TaskManagementSystem list =
            new TaskManagementSystem();

        list.addTask(
            101,
            "Design Homepage",
            "Pending"
        );

        list.addTask(
            102,
            "Create Database",
            "In Progress"
        );

        list.addTask(
            103,
            "Testing",
            "Completed"
        );

        System.out.println("All Tasks:");
        list.traverseTasks();

        System.out.println(
            "\nSearching Task 102:"
        );

        Task t = list.searchTask(102);

        if (t != null)
            System.out.println(
                t.taskId + " | " +
                t.taskName + " | " +
                t.status
            );
        else
            System.out.println("Task Not Found");

        System.out.println(
            "\nDeleting Task 102"
        );

        list.deleteTask(102);

        System.out.println(
            "\nTasks After Deletion:"
        );

        list.traverseTasks();
    }
}