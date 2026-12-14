/* =========================================================
   Scientific & Engineering Programming · reference-data.js
   The command reference content. Each command has:
     cat      index into CATEGORIES
     name     what the card is called
     what     one-line explanation
     syntax   the forms you will type
     example  MATLAB code      output  what MATLAB prints
     watch    the most common mistake
     steps    ids of the lab steps that use it
   ========================================================= */
window.MATLAB_REFERENCE = {
  CATEGORIES: [
    'Files and workspace',
    'Building arrays',
    'Indexing',
    'Complex numbers',
    'Logic',
    'Control flow',
    'Functions and output',
    'Linear algebra',
    'Plotting'
  ],

  STEPS: {
    s0: 'Setup',
    s1: 'Folders',
    s2: 'save / load',
    s3: 'Matrices',
    s4: 'char & logical',
    s5: 'real / imag',
    s6: 'Logical indexing',
    s7: 'de Morgan',
    s8: 'Arrays & plots',
    s9: 'Rotations',
    s10: 'for loop',
    s11: 'while loop',
    s12: 'Rank–nullity'
  },

  COMMANDS: [
    /* ---------- Files and workspace ---------- */
    {
      cat: 0,
      name: 'pwd, ls, cd, mkdir',
      what: 'Where am I (pwd), what is here (ls or dir), go somewhere (cd), make a folder (mkdir). Paths use / on every system; cd .. goes one level up.',
      syntax: 'pwd   ls   cd folder   cd ..   mkdir a/b',
      example: `mkdir SciEng/lab2
cd SciEng/lab2
pwd`,
      output: `ans = '/MATLAB Drive/SciEng/lab2'`,
      watch: "Folder names with spaces need the function form: cd('My Folder').",
      steps: ['s1']
    },
    {
      cat: 0,
      name: 'exist',
      what: 'Checks whether a name exists: 2 for a file, 7 for a folder, 1 for a variable, 0 for nothing.',
      syntax: "exist('name', 'file')   exist('x', 'var')",
      example: `exist('lab2.mlx', 'file')
exist('nothing_here.txt', 'file')`,
      output: `ans = 2
ans = 0`,
      watch: 'Without the second argument, exist also finds functions on the path, which can confuse.',
      steps: ['s1', 's2']
    },
    {
      cat: 0,
      name: 'save, load',
      what: 'save writes workspace variables to a .mat file; load reads them back. Command and function form do the same.',
      syntax: "save('file.mat')   save('file.mat', 'a', 'b')   load('file.mat')",
      example: `a = pi; b = 2/pi^2;
save('mySession.mat')
clear
load('mySession.mat')
a`,
      output: `a = 3.1416`,
      watch: 'save without a list stores every variable in the workspace, not only the ones you just made.',
      steps: ['s2']
    },
    {
      cat: 0,
      name: 'clear, who, whos',
      what: 'clear removes variables (all, or the ones you name); who lists their names; whos adds size, bytes and class.',
      syntax: "clear   clear a b   who   whos   who('-file', 'f.mat')",
      example: `x = 1; y = 2;
clear x
who`,
      output: `Your variables are:

y`,
      watch:
        'clear does not touch functions at the end of a live script, which is why check() survives Task 2.',
      steps: ['s2']
    },
    /* ---------- Building arrays ---------- */
    {
      cat: 1,
      name: '[ ]  with  space  and  ;',
      what: 'Square brackets build a matrix: space or comma for the next column, semicolon for the next row. Whole matrices can be glued the same way.',
      syntax: '[1 2; 3 4]   [A; B]  (stack)   [A B]  (side by side)',
      example: `A = [1 -3; -2 3];
C = [1 1];
D = [C; A]`,
      output: `D = 3×2
     1     1
     1    -3
    -2     3`,
      watch:
        'Blocks must fit: the same number of columns to stack with ;, the same number of rows to join with a space.',
      steps: ['s3', 's4']
    },
    {
      cat: 1,
      name: 'zeros, ones, eye',
      what: 'Ready-made matrices: all zeros, all ones, the identity. zeros(n) alone is n×n.',
      syntax: 'zeros(m, n)   ones(m, n)   eye(n)',
      example: `zeros(3, 1)
ones(1, 2)
eye(2)`,
      output: `ans = 3×1
     0
     0
     0
ans = 1×2
     1     1
ans = 2×2
     1     0
     0     1`,
      watch: 'zeros(3) is 3×3, not 1×3. For a row write zeros(1, 3).',
      steps: ['s3', 's9', 's10']
    },
    {
      cat: 1,
      name: 'start:step:end',
      what: 'The colon operator makes a row of equally spaced numbers. Without a step, the step is 1.',
      syntax: 'a:b   a:step:b',
      example: `0:0.25:1
1:5`,
      output: `ans = 1×5
         0    0.2500    0.5000    0.7500    1.0000
ans = 1×5
     1     2     3     4     5`,
      watch: '0:0.1:10 has 101 elements, not 100: both ends are included.',
      steps: ['s8', 's10']
    },
    {
      cat: 1,
      name: "'text'  (char array)",
      what: 'Single quotes make a char array: one element per character, so equal-length rows stack into a matrix.',
      syntax: "'ABAA'   [r1; r2]",
      example: `G = ['ABAA'; 'BBCA']
size(G)`,
      output: `G = 2×4 char array
    'ABAA'
    'BBCA'
ans = 1×2
     2     4`,
      watch: 'Double quotes make a string (one element). Rows of different lengths cannot stack as chars.',
      steps: ['s4']
    },
    {
      cat: 1,
      name: 'true, false, logical',
      what: 'Logical values 1 and 0. logical() turns numbers into logicals (any nonzero becomes 1).',
      syntax: 'true   false   logical([1 0 2])   class(x)',
      example: `L = [true true false false]
class(L)`,
      output: `L = 1×4 logical array
   1   1   0   0
ans = 'logical'`,
      watch: '[1 1 0 0] is double, not logical: isequal compares values, so use islogical to test the type.',
      steps: ['s4', 's7']
    },
    {
      cat: 1,
      name: 'rand, randi, rng',
      what: "rand gives decimals in (0, 1); randi(imax, m, n) gives integers 1…imax; rng('default') resets the generator so runs repeat.",
      syntax: "rand(m, n)   randi(imax, m, n)   rng('default')",
      example: `rng('default')
randi(10, 1, 5)`,
      output: `ans = 1×5
     9    10     2    10     7`,
      watch: 'randi(5, 1) is ONE number (1×1); randi(5, 3) is a 3×3 matrix, not 3 numbers.',
      steps: ['s6', 's11', 's12']
    },
    {
      cat: 1,
      name: 'size, numel',
      what: 'size gives [rows columns]; size(A, 1) only rows, size(A, 2) only columns; numel counts all elements.',
      syntax: 'size(A)   size(A, 2)   numel(A)',
      example: `A = zeros(2, 3);
size(A)
size(A, 2)
numel(A)`,
      output: `ans = 1×2
     2     3
ans = 3
ans = 6`,
      watch: 'length(A) is the larger dimension, which is rarely what you want for a matrix.',
      steps: ['s8', 's12']
    },
    /* ---------- Indexing ---------- */
    {
      cat: 2,
      name: 'A(i, j)  and  :',
      what: 'Round brackets index, counting from 1. A colon alone means "all"; a vector of numbers picks several rows or columns; end is the last index.',
      syntax: 'A(2, 3)   A([1 3 5], :)   A(:, [1 3])   A(end, :)',
      example: `H = magic(4);
H([1 3], :)
H(:, end)'`,
      output: `ans = 2×4
    16     2     3    13
     9     7     6    12
ans = 1×4
    13     8    12     1`,
      watch: 'MATLAB counts from 1: A(0) is an error.',
      steps: ['s3', 's4', 's6']
    },
    {
      cat: 2,
      name: 'logical indexing  A(A > 6)',
      what: 'A logical array used as an index keeps the entries where it is 1. The result is a column (or a row, if A is a row).',
      syntax: 'A(A > 6)   A(A < 0) = 0',
      example: `A = [9 2 7 1 8];
A > 6
A(A > 6)`,
      output: `ans = 1×5 logical array
   1   0   1   0   1
ans = 1×3
     9     7     8`,
      watch: 'The mask must have the same size as A.',
      steps: ['s6']
    },
    {
      cat: 2,
      name: 'find, nnz',
      what: 'find gives the positions of the true (nonzero) entries; nnz counts them.',
      syntax: 'find(mask)   nnz(mask)',
      example: `find([0 0 1 0 1])
nnz([0 0 1 0 1])`,
      output: `ans = 1×2
     3     5
ans = 2`,
      watch:
        'For a matrix, find returns linear (column-by-column) positions unless you ask for [row, col] = find(...).',
      steps: ['s6']
    },
    /* ---------- Complex numbers ---------- */
    {
      cat: 3,
      name: '1i, exp, real, imag',
      what: '1i is the imaginary unit. exp(1i*t) = cos t + i sin t. real and imag take the parts of every element at once.',
      syntax: '3 - 4i   exp(1i*pi/4)   real(C)   imag(C)   abs(C)   angle(C)',
      example: `z = 4*exp(1i*pi/4)
[real(z) imag(z) abs(z)]`,
      output: `z = 2.8284 + 2.8284i
ans = 1×3
    2.8284    2.8284    4.0000`,
      watch: 'Plain i and j work too, until a loop uses them as counters. 3e^i is not valid; 3e1 means 30.',
      steps: ['s3', 's5']
    },
    /* ---------- Logic ---------- */
    {
      cat: 4,
      name: '~  &  |  (not, and, or)',
      what: 'Element-wise logic on arrays. && and || are the short-circuit versions for single true/false values in if and while.',
      syntax: '~p   p & q   p | q   a && b   a || b',
      example: `p = [true true false false];
q = [true false true false];
~(p & q)`,
      output: `ans = 1×4 logical array
   0   1   1   1`,
      watch: '~= is "not equal"; != does not exist in MATLAB.',
      steps: ['s7', 's11']
    },
    {
      cat: 4,
      name: 'any, all',
      what: "any: is at least one element true? all: are all true? On a matrix both work column by column; add (:) or 'all' for the whole matrix.",
      syntax: 'any(v)   all(v)   all(M)  (per column)   all(M(:))',
      example: `D = [5 9; 3 8];
all(D > 4)
all(D(:) > 4)`,
      output: `ans = 1×2 logical array
   0   1
ans = logical
   0`,
      watch:
        'if on a matrix condition means "if all elements are true", which hides mistakes: write all() or any() explicitly.',
      steps: ['s6', 's9']
    },
    {
      cat: 4,
      name: 'isequal, comparisons with a tolerance',
      what: 'isequal checks same size and same values exactly. Decimals carry rounding errors, so compare computed numbers with a tolerance.',
      syntax: 'isequal(A, B)   all(abs(A(:) - B(:)) < 1e-12)',
      example: `0.1 + 0.2 == 0.3
abs(0.1 + 0.2 - 0.3) < 1e-12`,
      output: `ans = logical
   0
ans = logical
   1`,
      watch: '== on computed decimals is a classic bug: R1*R2 - I can be 1e-17, not 0.',
      steps: ['s7', 's9']
    },
    {
      cat: 4,
      name: 'ischar, islogical, isreal',
      what: 'Ask about the type or nature of an array: text, logical, or without imaginary part.',
      syntax: 'ischar(x)   islogical(x)   isreal(x)   class(x)',
      example: `[ischar('AB') islogical([1 0]) isreal(3 + 0i)]`,
      output: `ans = 1×3 logical array
   1   0   1`,
      watch: '[1 0] is double, so islogical gives 0; true/false or logical() make logicals.',
      steps: ['s4', 's5']
    },
    /* ---------- Control flow ---------- */
    {
      cat: 5,
      name: 'if, elseif, else',
      what: 'Runs a block when its condition is true. Close with end.',
      syntax: 'if cond … elseif cond … else … end',
      example: `count = 2;
if count <= 2
    disp('it went fast')
else
    disp('you had to wait')
end`,
      output: `it went fast`,
      watch: "On one line separate parts with commas: if x > 0, disp('pos'), end.",
      steps: ['s6', 's9', 's11']
    },
    {
      cat: 5,
      name: 'for',
      what: 'Repeats a block for each column of the given array (usually a range like 1:N). Fill arrays you made with zeros() first.',
      syntax: 'for k = 1:N … end   for p = [true false] … end',
      example: `y = zeros(1, 4); y(1) = 1;
for k = 1:3
    y(k+1) = 0.5*y(k) + 3;
end
y`,
      output: `y = 1×4
    1.0000    3.5000    4.7500    5.3750`,
      watch: 'Do not use i or j as the counter if the same script needs complex numbers.',
      steps: ['s7', 's10', 's12']
    },
    {
      cat: 5,
      name: 'while',
      what: 'Repeats while the condition is true: for loops where you do not know the number of steps in advance.',
      syntax: 'while cond … end',
      example: `n = 1;
while n < 100
    n = 2*n;
end
n`,
      output: `n = 128`,
      watch:
        'Make sure something inside the loop changes the condition, or it never stops (Ctrl+C breaks out).',
      steps: ['s11']
    },
    /* ---------- Functions and output ---------- */
    {
      cat: 6,
      name: '@(x)  anonymous functions',
      what: 'A one-line function stored in a variable. Use element-wise operators so it works on whole arrays.',
      syntax: 'f = @(x) x.^2 + 1;   f(3)   f([1 2 3])',
      example: `f2 = @(x) x.*exp(-x/2).*sin(x) + 1;
f2([0 pi])`,
      output: `ans = 1×2
     1     1`,
      watch: 'It captures variable values when it is created: changing them later does not change f.',
      steps: ['s8', 's9']
    },
    {
      cat: 6,
      name: '.*  ./  .^  (element-wise)',
      what: 'With a dot, operations go element by element. Without, * is matrix multiplication, / solves equations, ^ is a matrix power.',
      syntax: 'x.*y   x./y   x.^2',
      example: `x = [1 2 3];
x.^2
x.*[10 20 30]`,
      output: `ans = 1×3
     1     4     9
ans = 1×3
    10    40    90`,
      watch: 'x^2 on a row vector gives "Incorrect dimensions for raising a matrix to a power".',
      steps: ['s8', 's10']
    },
    {
      cat: 6,
      name: 'arrayfun',
      what: 'Applies a function to every element of an array, one at a time. Handy to check a vectorized formula against a point-by-point version.',
      syntax: 'arrayfun(f, x)',
      example: `arrayfun(@(t) t^2, [1 2 3])`,
      output: `ans = 1×3
     1     4     9`,
      watch: 'Slower than writing the formula with .* .^ directly.',
      steps: ['s8']
    },
    {
      cat: 6,
      name: 'function … end  (local functions)',
      what: 'A named function. In a live script, local functions must be at the very end of the file; they survive clear.',
      syntax: 'function out = name(in) … end',
      example: `function ok = near(a, b)
    ok = isequal(size(a), size(b)) && all(abs(a(:) - b(:)) < 1e-9);
end`,
      output: ``,
      watch: 'Code after a local function in a live script is an error: functions go last.',
      steps: ['s0']
    },
    {
      cat: 6,
      name: 'disp, fprintf',
      what: 'disp shows a value or text. fprintf prints formatted text: %d whole number, %f decimal, %.3f three decimals, %s text, \\n new line.',
      syntax: "disp(x)   fprintf('k = %d, y = %.4f\\n', k, y)",
      example: `disp('it went fast')
fprintf('5 came after %d calls\\n', 3)`,
      output: `it went fast
5 came after 3 calls`,
      watch: 'fprintf does not add a new line on its own: end the format with \\n.',
      steps: ['s7', 's9', 's11', 's12']
    },
    /* ---------- Linear algebra ---------- */
    {
      cat: 7,
      name: "*  '  inv  det",
      what: "* is the matrix product, ' the transpose (conjugate transpose for complex), inv the inverse, det the determinant.",
      syntax: "A*B   A'   A.'   inv(A)   det(A)",
      example: `A = [2 1; 1 1];
A'
inv(A)
det(A)`,
      output: `ans = 2×2
     2     1
     1     1
ans = 2×2
    1.0000   -1.0000
   -1.0000    2.0000
ans = 1.0000          (rounding may also print 1)`,
      watch: 'To solve A x = b, write A\\b; it is faster and more accurate than inv(A)*b.',
      steps: ['s9', 's10']
    },
    {
      cat: 7,
      name: 'A \\ b',
      what: 'Solves the linear system A x = b. Used for the fixed point y* = (I − A)⁻¹ B.',
      syntax: 'x = A\\b',
      example: `(eye(2) - [0 1; 1/4 0]) \\ [0; 1]`,
      output: `ans = 2×1
    1.3333
    1.3333`,
      watch: 'The backslash leans towards the matrix: A\\b, not b\\A.',
      steps: ['s10']
    },
    {
      cat: 7,
      name: 'rank, null',
      what: 'rank(A) = dimension of the image (column space). null(A) returns an orthonormal basis of the kernel as columns, so size(null(A), 2) is the dimension of the kernel.',
      syntax: 'rank(A)   null(A)   size(null(A), 2)',
      example: `A = [1 2 3; 2 4 6];
rank(A)
size(null(A), 2)`,
      output: `ans = 1
ans = 2`,
      watch:
        'For a full-rank tall matrix null returns an empty n×0 matrix: its size(…, 2) is 0, which is right.',
      steps: ['s12']
    },
    {
      cat: 7,
      name: 'norm',
      what: 'Length of a vector, or the size of a matrix. Handy to test "is this (almost) zero?".',
      syntax: 'norm(v)   norm(A*x) < 1e-12',
      example: `norm([3 4])`,
      output: `ans = 5`,
      watch: '',
      steps: ['s12']
    },
    /* ---------- Plotting ---------- */
    {
      cat: 8,
      name: 'plot',
      what: "Draws y against x. A third argument sets the style: 'o-' circles joined by lines, 's-' squares, 'r--' red dashes. Several pairs draw several lines.",
      syntax: "plot(x, y)   plot(x, y, 'o-')   plot(x1, y1, x2, y2)",
      example: `x = 0:0.1:10;
plot(x, cos(x) + 2, 'b-')`,
      output: `(a blue cosine wave between 1 and 3)`,
      watch: 'x and y must have the same number of elements.',
      steps: ['s8', 's10']
    },
    {
      cat: 8,
      name: 'grid, xlabel, ylabel, title, legend',
      what: 'Decorate the current plot. legend takes one label per line in the order they were drawn.',
      syntax: "grid on   xlabel('k')   ylabel('y')   title('…')   legend('y_1', 'y_2')",
      example: `plot(1:5, (1:5).^2, 'o-')
grid on, xlabel('k'), ylabel('k^2'), title('Squares')`,
      output: `(a labelled plot with a grid)`,
      watch: "_ makes a subscript and ^ a superscript in labels: 'y_1', 'e^{-x/2}'.",
      steps: ['s8', 's10']
    },
    {
      cat: 8,
      name: 'figure, hold on',
      what: 'figure opens a new plot window, so the next plot does not replace the last one. hold on keeps the current plot and draws the next one on top.',
      syntax: 'figure   hold on … hold off',
      example: `plot(x, sin(x)), hold on
plot(x, cos(x)), hold off`,
      output: `(sine and cosine in one plot)`,
      watch: 'In a live script each section shows its own figures, so figure is often not needed.',
      steps: ['s8']
    }
  ]
};
