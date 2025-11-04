# SDE Assignment - Nov 2025  
### Candidate: Mohit Kumar

---

##  Project Overview

This Node.js module implements a function to **merge discontinuous time ranges** while treating small gaps (below a given threshold) as continuous.  
It ensures that overlapping or closely spaced time intervals are merged into clean, non-overlapping, and sorted ranges.

---

##  Problem Statement

You are given an array of time ranges `[start, end)` representing when a system was active.  
- Ranges may **overlap** or **touch**.  
- Gaps smaller than a given `threshold` (in milliseconds) should be treated as continuous.  

Your task is to merge these ranges into non-overlapping intervals.

---

## 🧠 Approach

1. **Sort** all input ranges by their start time.  
2. **Iterate** through them, merging if:
   - The next range overlaps with the current one, or  
   - The gap between them is ≤ `threshold`.  
3. **Output** sorted, non-overlapping ranges.  

This ensures a time complexity of **O(n log n)** (due to sorting).

---


---

## ⚙️ Installation & Setup

```bash
# 1. Navigate into the folder
cd NODEJS MODULE

# 2. (Optional) Initialize project if not already done
npm init -y

# 3. Run the test file
node test.js


