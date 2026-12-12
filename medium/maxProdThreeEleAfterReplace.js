// 3732. Maximum Product of Three Elements After One Replacement
// Medium
// Topics
// premium lock icon
// Companies
// Hint
// You are given an integer array nums.

// You must replace exactly one element in the array with any integer value in the range [-105, 105] (inclusive).

// After performing this single replacement, determine the maximum possible product of any three elements at distinct indices from the modified array.

// Return an integer denoting the maximum product achievable.

 

// Example 1:

// Input: nums = [-5,7,0]

// Output: 3500000

// Explanation:

// Replacing 0 with -105 gives the array [-5, 7, -105], which has a product (-5) * 7 * (-105) = 3500000. The maximum product is 3500000.

// Example 2:

// Input: nums = [-4,-2,-1,-3]

// Output: 1200000

// Explanation:

// Two ways to achieve the maximum product include:

// [-4, -2, -3] → replace -2 with 105 → product = (-4) * 105 * (-3) = 1200000.
// [-4, -1, -3] → replace -1 with 105 → product = (-4) * 105 * (-3) = 1200000.
// The maximum product is 1200000.
// Example 3:

// Input: nums = [0,10,0]

// Output: 0

// Explanation:

// There is no way to replace an element with another integer and not have a 0 in the array. Hence, the product of all three elements will always be 0, and the maximum product is 0.

 /**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
let lar1 = -Infinity, lar2 = -Infinity;
    let small1 = Infinity, small2 = Infinity;

    for (let num of nums) {
        if (num > lar1) {
            lar2 = lar1;
            lar1 = num;
        } else if (num > lar2) {
            lar2 = num;
        }

        if (num < small1) {
            small2 = small1;
            small1 = num;
        } else if (num < small2) {
            small2 = num;
        }
    }

    return Math.max(
        lar1 * lar2 * 100000,
        small1 * small2 * 100000,
        lar1 * small1 * -100000
    );
};