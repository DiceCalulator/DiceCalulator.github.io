function listWaysForAllSums(n, s) {
    n = Number(n);
    s = Number(s);
    const allSums = {};

    // Helper to find combinations
    function backtrack(remainingN, currentSum, path) {
        if (remainingN === 0) {
            if (!allSums[currentSum]) allSums[currentSum] = [];
            allSums[currentSum].push(`[${path.join(',')}]`);
            return;
        }
        for (let face = 1; face <= s; face++) {
            path.push(face);
            backtrack(remainingN - 1, currentSum + face, path);
            path.pop();
        }
    }

    backtrack(n, 0, []);
    return allSums;
}

document.getElementById('go').addEventListener('click', () => {
    const n = document.getElementById('count').value;
    const s = document.getElementById('sides').value;
    const results = listWaysForAllSums(n, s);
    
    let htmlOutput = "";
    // Sort sums numerically
    Object.keys(results).sort((a, b) => a - b).forEach(sum => {
        htmlOutput += `<strong>Sum ${sum}</strong> (${results[sum].length} ways):<br>`;
        htmlOutput += `<small>${results[sum].join(' ')}</small><br><br>`;
    });
    
    document.getElementById('ways').innerHTML = htmlOutput;
});
