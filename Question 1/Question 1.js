/**
 * Solution 1 - The easiest - Iterative Loop
 *
 * Iterates through all numbers from 1 to n and accumulates the result.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 *
 * Easy to understand and works well when a direct mathematical formula is not available.
 */
var sum_to_n_b = function(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
};


/**
 * Solution 2 - Recursive Approach
 *
 * Recursively adds n to the sum of numbers from 1 to n - 1.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 *
 * Less efficient than the iterative approach because each recursive call
 * consumes stack space. Included to demonstrate an alternative implementation.
 */
var sum_to_n_c = function(n) {
    if (n <= 1) {
        return n;
    }

    return n + sum_to_n_c(n - 1);
};


/**
 * Solution 3 - The most efficient - Mathematical Formula (Gauss Formula)
 *
 * Uses the arithmetic series formula:
 * n * (n + 1) / 2
 *
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 *
 * Most efficient solution because it does not require iteration.
 */
var sum_to_n_a = function(n) {
    return (n * (n + 1)) / 2;
};
