/**
 * Array Flattener - The Jam Challenge
 * Bounty: 3 USDC
 * 
 * Flattens arbitrarily nested arrays into a single flat array.
 * Uses iterative approach to avoid stack overflow on deep nesting.
 */

function flatten<T>(arr: any[]): T[] {
  const result: T[] = [];
  const stack: any[] = [...arr];
  
  while (stack.length > 0) {
    const item = stack.shift();
    
    if (Array.isArray(item)) {
      // Prepend array items to maintain order
      stack.unshift(...item);
    } else {
      result.push(item);
    }
  }
  
  return result;
}

// Alternative recursive solution (elegant but may stack overflow)
function flattenRecursive<T>(arr: any[]): T[] {
  return arr.reduce((acc: T[], item) => {
    if (Array.isArray(item)) {
      return acc.concat(flattenRecursive(item));
    }
    return acc.concat(item);
  }, []);
}

// Test cases
const tests = [
  { input: [1, [2, [3, [4]]]], expected: [1, 2, 3, 4] },
  { input: [[1, 2], [3, 4]], expected: [1, 2, 3, 4] },
  { input: [], expected: [] },
  { input: [1, 2, 3], expected: [1, 2, 3] },
  { input: [[[[1]]]], expected: [1] },
  { input: [1, [2, "three", [4, { five: 5 }]]], expected: [1, 2, "three", 4, { five: 5 }] }
];

console.log("Testing flatten():");
tests.forEach((test, i) => {
  const result = flatten(test.input);
  const pass = JSON.stringify(result) === JSON.stringify(test.expected);
  console.log(`Test ${i + 1}: ${pass ? '✅ PASS' : '❌ FAIL'}`);
  if (!pass) {
    console.log(`  Expected: ${JSON.stringify(test.expected)}`);
    console.log(`  Got: ${JSON.stringify(result)}`);
  }
});

// Deep nesting test (performance)
const deepArray = Array.from({ length: 1000 }, (_, i) => [i]);
console.log(`\nDeep nesting test (1000 levels): ${flatten(deepArray).length === 1000 ? '✅ PASS' : '❌ FAIL'}`);

export { flatten, flattenRecursive };
