class Employee {
    int employeeId;
    String name;
    String position;
    double salary;

    Employee(int employeeId, String name,
             String position, double salary) {

        this.employeeId = employeeId;
        this.name = name;
        this.position = position;
        this.salary = salary;
    }

    void display() {
        System.out.println(
            employeeId + " | " +
            name + " | " +
            position + " | ₹" +
            salary
        );
    }
}

public class EmployeeManagementSystem {

    static Employee[] employees = new Employee[10];
    static int count = 0;
    static void addEmployee(Employee emp) {
        if (count < employees.length) {
            employees[count++] = emp;
            System.out.println("Employee Added");
        } else {
            System.out.println("Array Full");
        }
    }
    static Employee searchEmployee(int id) {
        for (int i = 0; i < count; i++) {
            if (employees[i].employeeId == id) {
                return employees[i];
            }
        }
        return null;
    }

    static void traverseEmployees() {
        System.out.println("\nEmployee Records:");
        for (int i = 0; i < count; i++) {
            employees[i].display();
        }
    }

    static void deleteEmployee(int id) {

        int index = -1;

        for (int i = 0; i < count; i++) {
            if (employees[i].employeeId == id) {
                index = i;
                break;
            }
        }

        if (index == -1) {
            System.out.println("Employee Not Found");
            return;
        }

        for (int i = index; i < count - 1; i++) {
            employees[i] = employees[i + 1];
        }

        employees[count - 1] = null;
        count--;

        System.out.println("Employee Deleted");
    }

    public static void main(String[] args) {

        addEmployee(
            new Employee(101,
            "Ravi",
            "Manager",
            60000)
        );

        addEmployee(
            new Employee(102,
            "Priya",
            "Developer",
            45000)
        );

        addEmployee(
            new Employee(103,
            "Rahul",
            "Tester",
            40000)
        );

        traverseEmployees();

        System.out.println("\nSearching Employee 102:");

        Employee emp = searchEmployee(102);

        if (emp != null)
            emp.display();
        else
            System.out.println("Not Found");

        System.out.println("\nDeleting Employee 102:");
        deleteEmployee(102);

        traverseEmployees();
    }
}