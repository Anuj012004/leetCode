// 1202. Smallest String With Swaps
// Medium
// Topics
// premium lock icon
// Companies
// Hint
// You are given a string s, and an array of pairs of indices in the string pairs where pairs[i] = [a, b] indicates 2 indices(0-indexed) of the string.

// You can swap the characters at any pair of indices in the given pairs any number of times.

// Return the lexicographically smallest string that s can be changed to after using the swaps.

 

// Example 1:

// Input: s = "dcab", pairs = [[0,3],[1,2]]
// Output: "bacd"
// Explaination: 
// Swap s[0] and s[3], s = "bcad"
// Swap s[1] and s[2], s = "bacd"
// Example 2:

// Input: s = "dcab", pairs = [[0,3],[1,2],[0,2]]
// Output: "abcd"
// Explaination: 
// Swap s[0] and s[3], s = "bcad"
// Swap s[0] and s[2], s = "acbd"
// Swap s[1] and s[2], s = "abcd"
// Example 3:

// Input: s = "cba", pairs = [[0,1],[1,2]]
// Output: "abc"
// Explaination: 
// Swap s[0] and s[1], s = "bca"
// Swap s[1] and s[2], s = "bac"
// Swap s[0] and s[1], s = "abc"
 

// Constraints:

// 1 <= s.length <= 10^5
// 0 <= pairs.length <= 10^5
// 0 <= pairs[i][0], pairs[i][1] < s.length
// s only contains lower case English letters.



/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function(s, pairs) {
    let parent = Array.from(s, (_, i) => i);

    // Find parent
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // Join two groups
    function union(a, b) {
        parent[find(a)] = find(b);
    }

    // Connect pairs
    for (let [a, b] of pairs) {
        union(a, b);
    }

    // Group characters by root
    let map = new Map();

    for (let i = 0; i < s.length; i++) {
        let root = find(i);

        if (!map.has(root)) {
            map.set(root, []);
        }

        map.get(root).push(s[i]);
    }

    // Sort every group
    for (let chars of map.values()) {
        chars.sort().reverse();
    }

    // Build answer
    let ans = "";

    for (let i = 0; i < s.length; i++) {
        let root = find(i);
        ans += map.get(root).pop();
    }

    return ans;
};