/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
    if (!Array.isArray(ranges) || ranges.length === 0) return [];
  
    // 1. Sort ranges by start time
    const sorted = ranges.sort((a, b) => a[0] - b[0]);
  
    const merged = [];
    let [currentStart, currentEnd] = sorted[0];
  
    for (let i = 1; i < sorted.length; i++) {
      const [nextStart, nextEnd] = sorted[i];
  
      // Check if current and next ranges overlap or are within threshold
      if (nextStart <= currentEnd + threshold) {
        // Merge by extending end to max of both
        currentEnd = Math.max(currentEnd, nextEnd);
      } else {
        // No overlap — push current and start new range
        merged.push([currentStart, currentEnd]);
        [currentStart, currentEnd] = [nextStart, nextEnd];
      }
    }
  
    // Push the last range
    merged.push([currentStart, currentEnd]);
  
    return merged;
  };
  
  module.exports = {
    mergeTimeRanges
  };
  