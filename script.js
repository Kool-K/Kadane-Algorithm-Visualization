document.addEventListener('DOMContentLoaded', () => {
    const arrayInput = document.getElementById('array-input');
    const speedDropdown = document.getElementById('speed-dropdown');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');
    const arrayContainer = document.getElementById('array-container');
    const currentSumValue = document.getElementById('current-sum-value');
    const maxSumValue = document.getElementById('max-sum-value');
    const resetWarning = document.getElementById('current-sum-reset-warning');
    const maxSumUpdateMsg = document.getElementById('max-sum-update-msg');
    const currentSumCard = document.querySelector('.current-sum-card');
    const maxSumCard = document.querySelector('.max-sum-card');

    let arr = [];
    let isAnimating = false;
    let abortController = null;

    // Initialize array parsing
    function parseArray() {
        const inputVal = arrayInput.value;
        arr = inputVal.split(',')
            .map(item => item.trim())
            .filter(item => item !== '')
            .map(item => parseInt(item, 10))
            .filter(item => !isNaN(item));
        
        if (arr.length === 0) {
            arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
            arrayInput.value = arr.join(', ');
        }
    }

    function renderArray() {
        arrayContainer.innerHTML = '';
        arr.forEach((num, index) => {
            const el = document.createElement('div');
            el.className = 'array-element';
            el.id = `arr-el-${index}`;
            el.textContent = num;
            arrayContainer.appendChild(el);
        });
    }

    function resetVisualization() {
        if (abortController) {
            abortController.abort();
        }
        isAnimating = false;
        startBtn.disabled = false;
        arrayInput.disabled = false;
        currentSumValue.textContent = '0';
        maxSumValue.textContent = '-∞';
        resetWarning.className = 'status-warning hidden';
        maxSumUpdateMsg.className = 'status-warning hidden';
        currentSumCard.classList.remove('negative-flash');
        maxSumCard.classList.remove('new-max-flash');
        
        document.querySelectorAll('.array-element').forEach(el => {
            el.className = 'array-element';
        });
        document.querySelectorAll('code span').forEach(el => {
            el.classList.remove('highlight');
        });
        
        parseArray();
        renderArray();
    }

    resetBtn.addEventListener('click', resetVisualization);
    
    arrayInput.addEventListener('change', () => {
        if (!isAnimating) {
            resetVisualization();
        }
    });

    const delay = (ms, signal) => new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, ms);
        if (signal) {
            signal.addEventListener('abort', () => {
                clearTimeout(timeout);
                reject(new DOMException('Aborted', 'AbortError'));
            });
        }
    });

    function highlightCode(lineNum) {
        document.querySelectorAll('code span').forEach(el => {
            el.classList.remove('highlight');
        });
        if (lineNum > 0) {
            const line = document.getElementById(`code-line-${lineNum}`);
            if (line) line.classList.add('highlight');
        }
    }

    async function startAnimation() {
        if (isAnimating) return;
        
        parseArray();
        if (arr.length === 0) return;

        isAnimating = true;
        startBtn.disabled = true;
        arrayInput.disabled = true;
        renderArray();

        abortController = new AbortController();
        const signal = abortController.signal;

        let current_sum = 0;
        let max_sum = -Infinity;
        let current_start_idx = 0;
        let max_start_idx = 0;
        let max_end_idx = -1;

        currentSumValue.textContent = '0';
        maxSumValue.textContent = '-∞';

        const getAnimationSpeed = () => {
            const baseSpeed = 1000; // ms
            const speedMultiplier = parseFloat(speedDropdown.value) || 1;
            return baseSpeed / speedMultiplier;
        };

        try {
            for (let i = 0; i < arr.length; i++) {
                // Highlight current element pointer
                const currEl = document.getElementById(`arr-el-${i}`);
                currEl.classList.add('active');
                
                // Add to current subarray visually
                currEl.classList.add('current-subarray');

                // Line 1: current_sum += arr[i]
                highlightCode(1);
                current_sum += arr[i];
                currentSumValue.textContent = current_sum;
                await delay(getAnimationSpeed(), signal);

                // Line 2 & 3: if (current_sum > max_sum) max_sum = current_sum
                highlightCode(2);
                await delay(getAnimationSpeed() * 0.7, signal);

                if (current_sum > max_sum) {
                    highlightCode(3);
                    max_sum = current_sum;
                    maxSumValue.textContent = max_sum;
                    max_start_idx = current_start_idx;
                    max_end_idx = i;

                    // Visual effect for new max
                    maxSumCard.classList.add('new-max-flash');
                    maxSumUpdateMsg.textContent = 'Current > Max. Updating!';
                    maxSumUpdateMsg.className = 'status-warning success';
                    
                    // Update max subarray visuals
                    document.querySelectorAll('.array-element').forEach(el => el.classList.remove('max-subarray'));
                    for(let j = max_start_idx; j <= max_end_idx; j++) {
                        const el = document.getElementById(`arr-el-${j}`);
                        if(el) el.classList.add('max-subarray');
                    }

                    await delay(getAnimationSpeed(), signal);
                    maxSumCard.classList.remove('new-max-flash');
                    maxSumUpdateMsg.className = 'status-warning hidden';
                } else {
                    maxSumUpdateMsg.textContent = 'Current ≤ Max. No update.';
                    maxSumUpdateMsg.className = 'status-warning neutral';
                    await delay(getAnimationSpeed() * 0.8, signal);
                    maxSumUpdateMsg.className = 'status-warning hidden';
                }

                // Line 5 & 6: if (current_sum < 0) current_sum = 0
                highlightCode(5);
                await delay(getAnimationSpeed() * 0.7, signal);

                if (current_sum < 0) {
                    highlightCode(6);
                    
                    // Visual effect for negative sum reset
                    currentSumCard.classList.add('negative-flash');
                    resetWarning.className = 'status-warning';
                    
                    await delay(getAnimationSpeed(), signal);
                    
                    current_sum = 0;
                    currentSumValue.textContent = current_sum;
                    current_start_idx = i + 1; // Next subarray would start after this

                    // Clear current subarray visual highlight since it's discarded
                    for(let j = 0; j <= i; j++) {
                         const el = document.getElementById(`arr-el-${j}`);
                         if(el) el.classList.remove('current-subarray');
                    }

                    await delay(getAnimationSpeed(), signal);
                    
                    currentSumCard.classList.remove('negative-flash');
                    resetWarning.className = 'status-warning hidden';
                }
                
                currEl.classList.remove('active');
                highlightCode(0); // clear code highlight
                await delay(getAnimationSpeed() * 0.5, signal);
            }

            // Final highlight for max subarray
            document.querySelectorAll('.array-element').forEach((el, index) => {
                el.classList.remove('current-subarray');
                if (index >= max_start_idx && index <= max_end_idx) {
                    el.classList.add('max-subarray');
                }
            });
            
            // Re-highlight the best code block as completion
            maxSumCard.classList.add('new-max-flash');
            await delay(1000, signal);
            maxSumCard.classList.remove('new-max-flash');

        } catch (err) {
            if (err.name === 'AbortError') {
                console.log('Animation aborted');
            } else {
                console.error(err);
            }
        } finally {
            isAnimating = false;
            startBtn.disabled = false;
            arrayInput.disabled = false;
        }
    }

    startBtn.addEventListener('click', startAnimation);
    
    // Initial render
    resetVisualization();
});
