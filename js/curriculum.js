/* ============================================================
   curriculum.js — All lesson data & course structure
   ============================================================ */

const CURRICULUM = [
  {
    section: "🟢 FOUNDATIONS",
    items: [
      {
        id: 0,
        title: "Hello, World!",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "Write your very first C program and understand how it works.",
        concepts: [
          {
            title: "Your First C Program",
            text: `Every C program starts with a <strong>main function</strong> — it's the entry point where execution begins. The <code class="inline-code">#include &lt;stdio.h&gt;</code> line imports the standard I/O library which lets us print to the screen.`
          },
          {
            title: "printf — Print to Screen",
            text: `<code class="inline-code">printf()</code> is the most common output function. It prints formatted text. The <code class="inline-code">\\n</code> at the end is a <strong>newline character</strong> — it moves the cursor to the next line.`
          }
        ],
        hint: "A C program needs #include <stdio.h> at the top, a main() function, and a return 0 at the end.",
        challenge: "Modify the program to print your name on a second line.",
        defaultCode: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`
      },
      {
        id: 1,
        title: "Variables & Data Types",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "Learn how to store data using different variable types.",
        concepts: [
          {
            title: "What Are Variables?",
            text: `Variables are named containers that store data. In C, you must <strong>declare the type</strong> before using a variable. The basic types are <code class="inline-code">int</code> (integers), <code class="inline-code">float</code> (decimals), <code class="inline-code">char</code> (single character), and <code class="inline-code">double</code> (precise decimals).`
          },
          {
            title: "Format Specifiers",
            text: `When printing variables with <code class="inline-code">printf</code>, use format specifiers: <code class="inline-code">%d</code> for int, <code class="inline-code">%f</code> for float, <code class="inline-code">%c</code> for char, <code class="inline-code">%s</code> for string, <code class="inline-code">%lf</code> for double.`
          }
        ],
        hint: "Use %d for integers, %f for floats, and %c for characters in printf.",
        challenge: "Declare a variable for your age and print: 'I am X years old.'",
        defaultCode: `#include <stdio.h>

int main() {
    int age = 25;
    float height = 5.9;
    char grade = 'A';

    printf("Age: %d\\n", age);
    printf("Height: %.1f\\n", height);
    printf("Grade: %c\\n", grade);

    return 0;
}`
      },
      {
        id: 2,
        title: "Operators & Expressions",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "Perform arithmetic, comparisons, and logical operations.",
        concepts: [
          {
            title: "Arithmetic Operators",
            text: `C supports <code class="inline-code">+</code> (add), <code class="inline-code">-</code> (subtract), <code class="inline-code">*</code> (multiply), <code class="inline-code">/</code> (divide), <code class="inline-code">%</code> (modulo). Be careful: integer division truncates (e.g. <code class="inline-code">7/2 = 3</code>).`
          },
          {
            title: "Increment & Decrement",
            text: `<code class="inline-code">++</code> adds 1, <code class="inline-code">--</code> subtracts 1. Prefix (<code class="inline-code">++x</code>) changes then uses; postfix (<code class="inline-code">x++</code>) uses then changes.`
          }
        ],
        hint: "To get decimal division, cast one operand: (float)a / b",
        challenge: "Calculate the area of a circle with radius 7. (Use 3.14159 for pi)",
        defaultCode: `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    printf("Add: %d\\n", a + b);
    printf("Sub: %d\\n", a - b);
    printf("Mul: %d\\n", a * b);
    printf("Div (int): %d\\n", a / b);
    printf("Modulo: %d\\n", a % b);
    printf("Float div: %.2f\\n", (float)a / b);

    int x = 5;
    printf("x++ = %d\\n", x++);
    printf("After: x = %d\\n", x);

    return 0;
}`
      },
      {
        id: 3,
        title: "User Input with scanf",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "Read data from the user using scanf.",
        concepts: [
          {
            title: "scanf — Read Input",
            text: `<code class="inline-code">scanf()</code> reads formatted input from the keyboard. Use <code class="inline-code">&amp;</code> before the variable name (address operator) — this tells scanf <em>where</em> in memory to store the value.`
          },
          {
            title: "Input in the Sandbox",
            text: `In this sandbox, programs that call scanf will wait for input. The Piston execution environment supports stdin via the input field.`
          }
        ],
        hint: "Always use & before variable names in scanf, except for strings/arrays.",
        challenge: "Ask the user for two numbers and print their sum and product.",
        defaultCode: `#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    printf("You entered: %d\\n", num);
    printf("Doubled: %d\\n", num * 2);
    printf("Squared: %d\\n", num * num);

    return 0;
}`
      }
    ]
  },
  {
    section: "🔵 CONTROL FLOW",
    items: [
      {
        id: 4,
        title: "if / else Statements",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "Make decisions in your programs with conditional logic.",
        concepts: [
          {
            title: "Conditional Logic",
            text: `The <code class="inline-code">if</code> statement executes a block only if the condition is <strong>true</strong>. Use <code class="inline-code">else if</code> for additional conditions, and <code class="inline-code">else</code> as a fallback.`
          },
          {
            title: "Comparison Operators",
            text: `<code class="inline-code">==</code> (equal), <code class="inline-code">!=</code> (not equal), <code class="inline-code">&gt;</code>, <code class="inline-code">&lt;</code>, <code class="inline-code">&gt;=</code>, <code class="inline-code">&lt;=</code>. <strong>Warning:</strong> Don't confuse <code class="inline-code">=</code> (assignment) with <code class="inline-code">==</code> (comparison)!`
          }
        ],
        hint: "Use == for comparison, not = (which is assignment).",
        challenge: "Write a program that checks if a number is positive, negative, or zero.",
        defaultCode: `#include <stdio.h>

int main() {
    int score = 75;

    if (score >= 90) {
        printf("Grade: A\\n");
    } else if (score >= 80) {
        printf("Grade: B\\n");
    } else if (score >= 70) {
        printf("Grade: C\\n");
    } else if (score >= 60) {
        printf("Grade: D\\n");
    } else {
        printf("Grade: F\\n");
    }

    printf("Result: %s\\n", score >= 60 ? "PASS" : "FAIL");

    return 0;
}`
      },
      {
        id: 5,
        title: "while & do-while Loops",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "Repeat code while a condition is true.",
        concepts: [
          {
            title: "while Loop",
            text: `The <code class="inline-code">while</code> loop checks the condition <em>before</em> each iteration. If the condition is false at the start, the loop body never executes. Always ensure the loop will eventually terminate!`
          },
          {
            title: "do-while Loop",
            text: `The <code class="inline-code">do-while</code> loop executes the body <em>first</em>, then checks the condition. This guarantees at least one execution — useful for menus and input validation.`
          }
        ],
        hint: "Make sure your loop variable changes each iteration or you'll get an infinite loop!",
        challenge: "Print all even numbers from 2 to 20 using a while loop.",
        defaultCode: `#include <stdio.h>

int main() {
    int i = 1;
    printf("Counting up:\\n");
    while (i <= 5) {
        printf("  %d\\n", i);
        i++;
    }

    printf("Countdown:\\n");
    int n = 5;
    do {
        printf("  %d...\\n", n);
        n--;
    } while (n > 0);
    printf("  LIFTOFF!\\n");

    return 0;
}`
      },
      {
        id: 6,
        title: "for Loops",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "The most common loop — compact and powerful.",
        concepts: [
          {
            title: "for Loop Anatomy",
            text: `A <code class="inline-code">for</code> loop has three parts: <strong>initialization</strong> (runs once), <strong>condition</strong> (checked each iteration), <strong>update</strong> (runs after each iteration).`
          },
          {
            title: "Nested Loops",
            text: `Loops can be nested. The inner loop completes fully for each outer iteration. Used for 2D patterns and matrix operations.`
          }
        ],
        hint: "for loops are best when you know the number of iterations.",
        challenge: "Print a 5×5 multiplication table using nested for loops.",
        defaultCode: `#include <stdio.h>

int main() {
    printf("Squares:\\n");
    for (int i = 1; i <= 5; i++) {
        printf("  %d^2 = %d\\n", i, i * i);
    }

    printf("\\nTriangle pattern:\\n");
    for (int row = 1; row <= 5; row++) {
        for (int col = 1; col <= row; col++) {
            printf("* ");
        }
        printf("\\n");
    }

    return 0;
}`
      },
      {
        id: 7,
        title: "switch Statement",
        tag: "Beginner",
        badge: "badge-beginner",
        desc: "Clean multi-way branching with switch-case.",
        concepts: [
          {
            title: "switch-case",
            text: `<code class="inline-code">switch</code> compares a variable to multiple <code class="inline-code">case</code> values. Always include <code class="inline-code">break</code>. Without break, execution <em>falls through</em> to the next case.`
          },
          {
            title: "When to Use switch",
            text: `Use <code class="inline-code">switch</code> when comparing a single variable against many constant values — cleaner than a long if-else chain.`
          }
        ],
        hint: "Don't forget 'break' after each case!",
        challenge: "Extend this program to handle lowercase letters too.",
        defaultCode: `#include <stdio.h>

int main() {
    char grade = 'B';

    switch (grade) {
        case 'A':
            printf("Excellent! 90-100\\n");
            break;
        case 'B':
            printf("Good! 80-89\\n");
            break;
        case 'C':
            printf("Average. 70-79\\n");
            break;
        case 'D':
            printf("Below Average. 60-69\\n");
            break;
        case 'F':
            printf("Failing. Below 60\\n");
            break;
        default:
            printf("Invalid grade.\\n");
    }

    return 0;
}`
      }
    ]
  },
  {
    section: "🟡 FUNCTIONS & ARRAYS",
    items: [
      {
        id: 8,
        title: "Functions",
        tag: "Intermediate",
        badge: "badge-intermediate",
        desc: "Write reusable, modular code with functions.",
        concepts: [
          {
            title: "Defining Functions",
            text: `A function has: <strong>return type</strong>, <strong>name</strong>, <strong>parameters</strong>, and a <strong>body</strong>. Use <code class="inline-code">void</code> if nothing is returned. Functions must be declared before they're called (or use a prototype).`
          },
          {
            title: "Pass by Value",
            text: `C passes arguments <em>by value</em> — the function gets a <strong>copy</strong>. Changes inside the function don't affect the caller's variable.`
          }
        ],
        hint: "To modify a variable inside a function, you'll need pointers.",
        challenge: "Write a function isPrime(n) that returns 1 if n is prime, 0 otherwise.",
        defaultCode: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

void printGreeting(char name[]) {
    printf("Hello, %s!\\n", name);
}

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    printf("3 + 7 = %d\\n", add(3, 7));
    printGreeting("World");
    printf("5! = %d\\n", factorial(5));
    printf("10! = %d\\n", factorial(10));

    return 0;
}`
      },
      {
        id: 9,
        title: "Arrays",
        tag: "Intermediate",
        badge: "badge-intermediate",
        desc: "Store multiple values of the same type in sequence.",
        concepts: [
          {
            title: "Array Basics",
            text: `An array stores a fixed number of same-type values. Arrays are <strong>zero-indexed</strong> — first element is at index 0, last is at index <code class="inline-code">size-1</code>.`
          },
          {
            title: "Array in Memory",
            text: `Array elements are stored <strong>contiguously</strong>. Accessing out-of-bounds indices causes <em>undefined behavior</em> — a common source of bugs!`
          }
        ],
        hint: "Remember: array indices go from 0 to size-1.",
        challenge: "Find the maximum and minimum values in an array of 10 numbers.",
        defaultCode: `#include <stdio.h>

int main() {
    int nums[] = {64, 25, 12, 22, 11, 90, 43, 7};
    int n = 8;

    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\\n");

    int sum = 0;
    for (int i = 0; i < n; i++) sum += nums[i];
    printf("Sum: %d\\n", sum);
    printf("Average: %.2f\\n", (float)sum / n);

    // Bubble sort
    for (int i = 0; i < n-1; i++)
        for (int j = 0; j < n-i-1; j++)
            if (nums[j] > nums[j+1]) {
                int tmp = nums[j]; nums[j] = nums[j+1]; nums[j+1] = tmp;
            }

    printf("Sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\\n");

    return 0;
}`
      },
      {
        id: 10,
        title: "Strings",
        tag: "Intermediate",
        badge: "badge-intermediate",
        desc: "Work with text using character arrays and string functions.",
        concepts: [
          {
            title: "Strings in C",
            text: `C strings are <strong>arrays of chars</strong> terminated by a null character <code class="inline-code">'\\0'</code>. Always allocate space for the null terminator!`
          },
          {
            title: "String Library",
            text: `Include <code class="inline-code">&lt;string.h&gt;</code> for: <code class="inline-code">strlen()</code>, <code class="inline-code">strcpy()</code>, <code class="inline-code">strcat()</code>, <code class="inline-code">strcmp()</code> (returns 0 if equal).`
          }
        ],
        hint: "Use strcmp() to compare strings — you can't use == for strings in C!",
        challenge: "Write a function that reverses a string in-place.",
        defaultCode: `#include <stdio.h>
#include <string.h>

int main() {
    char name[] = "C Programming";
    char greeting[50];

    printf("String: %s\\n", name);
    printf("Length: %lu\\n", strlen(name));

    strcpy(greeting, "Hello, ");
    strcat(greeting, name);
    strcat(greeting, "!");
    printf("%s\\n", greeting);

    char s1[] = "apple", s2[] = "banana";
    if (strcmp(s1, s2) < 0)
        printf("%s comes before %s\\n", s1, s2);

    printf("Uppercase: ");
    for (int i = 0; name[i] != '\\0'; i++) {
        char c = name[i];
        if (c >= 'a' && c <= 'z') c -= 32;
        printf("%c", c);
    }
    printf("\\n");

    return 0;
}`
      }
    ]
  },
  {
    section: "🔴 POINTERS & MEMORY",
    items: [
      {
        id: 11,
        title: "Pointers — The Core of C",
        tag: "Intermediate",
        badge: "badge-intermediate",
        desc: "Understand memory addresses and how pointers work.",
        concepts: [
          {
            title: "What is a Pointer?",
            text: `A pointer stores a <strong>memory address</strong>. Use <code class="inline-code">&var</code> to get an address, <code class="inline-code">*ptr</code> to dereference (access the value at that address).`
          },
          {
            title: "Pointer Arithmetic",
            text: `<code class="inline-code">ptr++</code> moves to the next element (adds sizeof(type) bytes). Array indexing <code class="inline-code">arr[i]</code> is equivalent to <code class="inline-code">*(arr + i)</code>.`
          }
        ],
        hint: "* has two meanings: in declaration it means 'pointer to', in expression it means 'dereference'.",
        challenge: "Write a swap function using pointers that modifies the original variables.",
        defaultCode: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10;
    int *ptr = &x;

    printf("x = %d\\n", x);
    printf("Address of x: %p\\n", (void*)&x);
    printf("*ptr = %d\\n", *ptr);

    *ptr = 99;
    printf("After *ptr = 99, x = %d\\n", x);

    int a = 5, b = 7;
    printf("\\nBefore swap: a=%d, b=%d\\n", a, b);
    swap(&a, &b);
    printf("After swap:  a=%d, b=%d\\n", a, b);

    return 0;
}`
      },
      {
        id: 12,
        title: "Dynamic Memory",
        tag: "Advanced",
        badge: "badge-advanced",
        desc: "Allocate memory at runtime using malloc, calloc, and free.",
        concepts: [
          {
            title: "malloc & free",
            text: `<code class="inline-code">malloc(size)</code> allocates bytes on the <strong>heap</strong>. Always check for NULL. <strong>Always call <code class="inline-code">free(ptr)</code></strong> when done — or you have a memory leak!`
          },
          {
            title: "calloc & realloc",
            text: `<code class="inline-code">calloc(n, size)</code> allocates and zeroes memory. <code class="inline-code">realloc(ptr, newSize)</code> resizes. Include <code class="inline-code">&lt;stdlib.h&gt;</code>.`
          }
        ],
        hint: "Every malloc needs a matching free. Use Valgrind to detect memory leaks.",
        challenge: "Dynamically allocate an array of n integers, fill with squares, print, then free.",
        defaultCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5;
    int *arr = (int*)malloc(n * sizeof(int));

    if (arr == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }

    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;

    printf("Dynamic array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");

    n = 8;
    arr = (int*)realloc(arr, n * sizeof(int));
    for (int i = 5; i < n; i++) arr[i] = (i + 1) * 10;

    printf("After realloc: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");

    free(arr);
    printf("Memory freed successfully.\\n");

    return 0;
}`
      }
    ]
  },
  {
    section: "🟣 STRUCTS & FILES",
    items: [
      {
        id: 13,
        title: "Structures (struct)",
        tag: "Intermediate",
        badge: "badge-intermediate",
        desc: "Group related data together into custom types.",
        concepts: [
          {
            title: "Defining a struct",
            text: `A <code class="inline-code">struct</code> groups different types under one name. Access members with <code class="inline-code">.</code> for regular structs, or <code class="inline-code">-&gt;</code> for pointer-to-struct.`
          },
          {
            title: "typedef with struct",
            text: `<code class="inline-code">typedef</code> creates a type alias — so you can write <code class="inline-code">Student s</code> instead of <code class="inline-code">struct Student s</code>.`
          }
        ],
        hint: "Use the -> operator when accessing struct members through a pointer.",
        challenge: "Create a Rectangle struct with width/height and compute area and perimeter.",
        defaultCode: `#include <stdio.h>

typedef struct {
    char name[50];
    int age;
    float gpa;
} Student;

void printStudent(Student s) {
    printf("Name: %s | Age: %d | GPA: %.2f\\n", s.name, s.age, s.gpa);
}

Student topStudent(Student arr[], int n) {
    Student top = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i].gpa > top.gpa) top = arr[i];
    return top;
}

int main() {
    Student students[] = {
        {"Alice", 20, 3.9},
        {"Bob",   22, 3.5},
        {"Carol", 21, 3.7}
    };
    int n = 3;

    printf("All students:\\n");
    for (int i = 0; i < n; i++) printStudent(students[i]);

    printf("\\nTop student:\\n");
    printStudent(topStudent(students, n));

    return 0;
}`
      },
      {
        id: 14,
        title: "File I/O",
        tag: "Advanced",
        badge: "badge-advanced",
        desc: "Read and write data to files on disk.",
        concepts: [
          {
            title: "Opening & Closing Files",
            text: `<code class="inline-code">fopen(filename, mode)</code>: <code class="inline-code">"r"</code> read, <code class="inline-code">"w"</code> write/overwrite, <code class="inline-code">"a"</code> append. Always check for NULL. Always <code class="inline-code">fclose()</code>.`
          },
          {
            title: "Reading & Writing",
            text: `<code class="inline-code">fprintf(file, ...)</code> writes text. <code class="inline-code">fgets()</code> reads a line. <code class="inline-code">feof(file)</code> checks end-of-file.`
          }
        ],
        hint: "File operations work in a virtual filesystem inside the sandbox.",
        challenge: "Write a program that counts the number of words in a text file.",
        defaultCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    FILE *fp = fopen("data.txt", "w");
    if (!fp) { printf("Error opening file!\\n"); return 1; }

    fprintf(fp, "Line 1: Hello, File!\\n");
    fprintf(fp, "Line 2: C File I/O\\n");
    fprintf(fp, "Line 3: Writing data\\n");
    fclose(fp);
    printf("File written successfully.\\n");

    fp = fopen("data.txt", "r");
    if (!fp) { printf("Cannot read file!\\n"); return 1; }

    char line[100];
    int lineCount = 0;
    printf("\\nFile contents:\\n");
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("  %s", line);
        lineCount++;
    }
    printf("\\nTotal lines: %d\\n", lineCount);
    fclose(fp);

    return 0;
}`
      }
    ]
  },
  {
    section: "⚫ ADVANCED",
    items: [
      {
        id: 15,
        title: "Linked Lists",
        tag: "Advanced",
        badge: "badge-advanced",
        desc: "Build dynamic data structures with pointers.",
        concepts: [
          {
            title: "What is a Linked List?",
            text: `A linked list is a chain of nodes, each containing <strong>data</strong> and a <strong>pointer to the next node</strong>. Unlike arrays, nodes are not contiguous — you can insert/delete in O(1) at known positions.`
          },
          {
            title: "Head Pointer",
            text: `The list is accessed through the <strong>head pointer</strong>. The last node points to <code class="inline-code">NULL</code>. Traverse by following <code class="inline-code">node-&gt;next</code> until NULL.`
          }
        ],
        hint: "Always update the next pointer before freeing nodes!",
        challenge: "Add a deleteNode(head, value) function that removes the first matching node.",
        defaultCode: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* createNode(int data) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = data;
    n->next = NULL;
    return n;
}

Node* prepend(Node* head, int data) {
    Node* n = createNode(data);
    n->next = head;
    return n;
}

void printList(Node* head) {
    while (head) {
        printf("%d", head->data);
        if (head->next) printf(" -> ");
        head = head->next;
    }
    printf(" -> NULL\\n");
}

void freeList(Node* head) {
    while (head) { Node* tmp = head->next; free(head); head = tmp; }
}

int main() {
    Node* head = NULL;
    for (int i = 5; i >= 1; i--) head = prepend(head, i * 10);

    printf("Linked list: ");
    printList(head);

    freeList(head);
    printf("List freed.\\n");
    return 0;
}`
      },
      {
        id: 16,
        title: "Preprocessor & Macros",
        tag: "Advanced",
        badge: "badge-advanced",
        desc: "Master #define, #ifdef, and compile-time tricks.",
        concepts: [
          {
            title: "#define Macros",
            text: `The preprocessor runs before compilation. <code class="inline-code">#define</code> creates constants and function-like macros. Macros are text-substituted — no type safety. For constants, <code class="inline-code">const</code> is often safer.`
          },
          {
            title: "Conditional Compilation",
            text: `<code class="inline-code">#ifdef / #ifndef / #endif</code> include/exclude code at compile time. Used for include guards and platform-specific code.`
          }
        ],
        hint: "Wrap macro arguments in parentheses: #define SQ(x) ((x)*(x))",
        challenge: "Write a macro MAX(a,b) that returns the maximum of two values.",
        defaultCode: `#include <stdio.h>

#define PI        3.14159265
#define MAX_SIZE  100
#define SQUARE(x) ((x) * (x))
#define MIN(a, b) ((a) < (b) ? (a) : (b))
#define DEBUG     1

int main() {
    printf("PI = %.5f\\n", PI);
    printf("3^2 = %d\\n", SQUARE(3));
    printf("MIN(7, 4) = %d\\n", MIN(7, 4));
    printf("SQUARE(1+2) = %d\\n", SQUARE(1+2));

    #ifdef DEBUG
    printf("[DEBUG] Debug mode enabled.\\n");
    printf("[DEBUG] MAX_SIZE = %d\\n", MAX_SIZE);
    #endif

    return 0;
}`
      }
    ]
  }
];

// Flat array for easy index access
const ALL_LESSONS = CURRICULUM.flatMap(s => s.items);
