import React, { useState, useEffect, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const theories = {
  bubble: {
    desc: "Bubble Sort is a simple sorting algorithm that repeatedly steps through the input list element by element, comparing the current element with the one after it, swapping their values if needed.",
    time: "O(n²)",
    space: "O(1)",
    code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr`
  },
  selection: {
    desc: "Selection Sort divides the input list into two parts: a sorted sublist and an unsorted sublist. It repeatedly selects the smallest element from the unsorted sublist and swaps it.",
    time: "O(n²)",
    space: "O(1)",
    code: `def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i+1, n):
            if arr[min_idx] > arr[j]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`
  },
  insertion: {
    desc: "Insertion Sort builds the final sorted array one item at a time. It takes each element and places it in its correct position within the already sorted part of the array.",
    time: "O(n²)",
    space: "O(1)",
    code: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i-1
        while j >= 0 and key < arr[j]:
            arr[j+1] = arr[j]
            j -= 1
        arr[j+1] = key
    return arr`
  },
  merge: {
    desc: "Merge Sort is a divide-and-conquer algorithm. It divides the array into halves, recursively sorts them, and then merges the two sorted halves back together.",
    time: "O(n log n)",
    space: "O(n)",
    code: `def merge_sort(arr):
    if len(arr) > 1:
        mid = len(arr)//2
        L, R = arr[:mid], arr[mid:]
        merge_sort(L)
        merge_sort(R)
        i = j = k = 0
        while i < len(L) and j < len(R):
            if L[i] <= R[j]:
                arr[k] = L[i]
                i += 1
            else:
                arr[k] = R[j]
                j += 1
            k += 1
        while i < len(L):
            arr[k], i, k = L[i], i+1, k+1
        while j < len(R):
            arr[k], j, k = R[j], j+1, k+1`
  },
  quick: {
    desc: "Quicksort works by selecting a 'pivot' element from the array and partitioning the other elements into two sub-arrays according to whether they are less than or greater than the pivot.",
    time: "O(n log n)",
    space: "O(log n)",
    code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)`
  },
  bucket: {
    desc: "Bucket Sort works by distributing elements into a number of buckets. Each bucket is then sorted individually.",
    time: "O(n + k)",
    space: "O(n + k)",
    code: `def bucket_sort(arr):
    if not arr: return arr
    max_val, min_val = max(arr), min(arr)
    bucket_count = len(arr)
    buckets = [[] for _ in range(bucket_count)]
    for num in arr:
        idx = int((num - min_val) / ((max_val - min_val + 1) / bucket_count))
        buckets[idx].append(num)
    for b in buckets: b.sort()
    k = 0
    for b in buckets:
        for num in b:
            arr[k] = num
            k += 1
    return arr`
  }
};

const generateId = () => Math.random().toString(36).substr(2, 9);

const SortingVisualizer = () => {
  const [inputArray, setInputArray] = useState([
    { id: '1a', val: 5 }, { id: '2b', val: 3 }, { id: '3c', val: 8 }, { id: '4d', val: 4 }, { id: '5e', val: 2 }
  ]);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [actions, setActions] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(5); // 1 to 10

  const timerRef = useRef(null);

  useEffect(() => {
    generateSteps();
  }, [inputArray, algorithm]);

  useEffect(() => {
    if (isPlaying) {
      // Much smoother speed curve: 1 = ~1300ms, 10 = ~100ms
      const delay = Math.max(100, 1400 - (speed * 130));
      timerRef.current = setInterval(() => {
        setCurrentStepIndex(prev => {
          if (prev < actions.length - 1) return prev + 1;
          setIsPlaying(false);
          return prev;
        });
      }, delay);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, speed, actions.length]);

  const handleInputSizeChange = (e) => {
    let size = parseInt(e.target.value);
    if (isNaN(size)) size = 2;
    if (size < 2) size = 2;
    if (size > 8) size = 8;
    
    let newArr = [...inputArray];
    while (newArr.length < size) {
      newArr.push({ id: generateId(), val: Math.floor(Math.random() * 90) + 10 });
    }
    if (newArr.length > size) {
      newArr = newArr.slice(0, size);
    }
    setInputArray(newArr);
  };

  const handleElementChange = (idx, value) => {
    let val = parseInt(value);
    if (isNaN(val)) val = 0;
    const newArr = [...inputArray];
    newArr[idx] = { ...newArr[idx], val: val }; // Keep same ID so animation doesn't break
    setInputArray(newArr);
  };

  const generateSteps = () => {
    let newActions = [];
    if (algorithm === 'bubble') newActions = generateBubbleSortSteps(inputArray);
    else if (algorithm === 'selection') newActions = generateSelectionSortSteps(inputArray);
    else if (algorithm === 'insertion') newActions = generateInsertionSortSteps(inputArray);
    else if (algorithm === 'merge') newActions = generateMergeSortSteps(inputArray);
    else if (algorithm === 'quick') newActions = generateQuickSortSteps(inputArray);
    else if (algorithm === 'bucket') newActions = generateBucketSortSteps(inputArray);
    
    setActions(newActions);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  const generateBubbleSortSteps = (arr) => {
    const actions = [];
    let currentArr = [...arr];
    let comparisons = 0, swaps = 0;
    let sortedIndices = new Set();
    
    actions.push({ snapshot: [...currentArr], message: 'Starting Bubble Sort...', activeLine: 2, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });

    for (let i = 0; i < currentArr.length; i++) {
      for (let j = 0; j < currentArr.length - i - 1; j++) {
        comparisons++;
        actions.push({ snapshot: [...currentArr], message: `Comparing ${currentArr[j].val} and ${currentArr[j+1].val}`, activeLine: 4, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [j, j+1], pointers: { [j]: 'j', [j+1]: 'j+1' } });

        if (currentArr[j].val > currentArr[j+1].val) {
          swaps++;
          let temp = currentArr[j];
          currentArr[j] = currentArr[j+1];
          currentArr[j+1] = temp;
          actions.push({ snapshot: [...currentArr], message: `Swapped ${currentArr[j].val} and ${currentArr[j+1].val}`, activeLine: 6, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [j, j+1], pointers: { [j]: 'j', [j+1]: 'j+1' } });
        }
      }
      sortedIndices.add(currentArr.length - i - 1);
      actions.push({ snapshot: [...currentArr], message: `Element ${currentArr[currentArr.length - i - 1].val} is in correct position.`, activeLine: 3, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [currentArr.length - i - 1], pointers: {} });
    }
    actions.push({ snapshot: [...currentArr], message: 'Array is sorted!', activeLine: 7, comparisons, swaps, sortedIndices: new Set([...Array(currentArr.length).keys()]), activeIndices: [], pointers: {} });
    return actions;
  };

  const generateSelectionSortSteps = (arr) => {
    const actions = [];
    let currentArr = [...arr];
    let comparisons = 0, swaps = 0;
    let sortedIndices = new Set();
    
    actions.push({ snapshot: [...currentArr], message: 'Starting Selection Sort...', activeLine: 2, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });

    for (let i = 0; i < currentArr.length; i++) {
      let min_idx = i;
      actions.push({ snapshot: [...currentArr], message: `Setting min_idx to ${i} (${currentArr[i].val})`, activeLine: 4, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [i], pointers: { [i]: 'i', [min_idx]: 'min' } });
      
      for (let j = i + 1; j < currentArr.length; j++) {
        comparisons++;
        actions.push({ snapshot: [...currentArr], message: `Comparing current min (${currentArr[min_idx].val}) with ${currentArr[j].val}`, activeLine: 6, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [min_idx, j], pointers: { [i]: 'i', [min_idx]: 'min', [j]: 'j' } });
        
        if (currentArr[min_idx].val > currentArr[j].val) {
          min_idx = j;
          actions.push({ snapshot: [...currentArr], message: `Found new minimum: ${currentArr[j].val} at index ${j}`, activeLine: 7, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [min_idx], pointers: { [i]: 'i', [min_idx]: 'min', [j]: 'j' } });
        }
      }
      swaps++;
      let temp = currentArr[i];
      currentArr[i] = currentArr[min_idx];
      currentArr[min_idx] = temp;
      sortedIndices.add(i);
      actions.push({ snapshot: [...currentArr], message: `Swapped ${currentArr[min_idx].val} and ${currentArr[i].val}. Element ${currentArr[i].val} is now sorted.`, activeLine: 8, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [i, min_idx], pointers: { [i]: 'i', [min_idx]: 'min' } });
    }
    actions.push({ snapshot: [...currentArr], message: 'Array is sorted!', activeLine: 9, comparisons, swaps, sortedIndices: new Set([...Array(currentArr.length).keys()]), activeIndices: [], pointers: {} });
    return actions;
  };

  const generateInsertionSortSteps = (arr) => {
    const actions = [];
    let currentArr = [...arr];
    let comparisons = 0, swaps = 0;
    let sortedIndices = new Set([0]);
    
    actions.push({ snapshot: [...currentArr], message: 'Starting Insertion Sort...', activeLine: 2, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [0], pointers: {} });

    for (let i = 1; i < currentArr.length; i++) {
      let keyItem = currentArr[i];
      let j = i - 1;
      actions.push({ snapshot: [...currentArr], message: `Selecting ${keyItem.val} to insert into sorted portion.`, activeLine: 3, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [i], pointers: { [i]: 'i' } });
      
      while (j >= 0) {
        comparisons++;
        actions.push({ snapshot: [...currentArr], message: `Comparing ${keyItem.val} with ${currentArr[j].val}`, activeLine: 5, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [j, j+1], pointers: { [j]: 'j', [j+1]: 'j+1' } });
        
        if (keyItem.val < currentArr[j].val) {
          swaps++;
          currentArr[j + 1] = currentArr[j];
          actions.push({ snapshot: [...currentArr], message: `Moved ${currentArr[j].val} to the right.`, activeLine: 6, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [j+1], pointers: { [j]: 'j', [j+1]: 'j+1' } });
          j -= 1;
        } else {
          break;
        }
      }
      currentArr[j + 1] = keyItem;
      sortedIndices.add(i);
      actions.push({ snapshot: [...currentArr], message: `Inserted ${keyItem.val} into correct position.`, activeLine: 8, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [j+1], pointers: { [j+1]: 'i' } });
    }
    actions.push({ snapshot: [...currentArr], message: 'Array is sorted!', activeLine: 9, comparisons, swaps, sortedIndices: new Set([...Array(currentArr.length).keys()]), activeIndices: [], pointers: {} });
    return actions;
  };

  const generateMergeSortSteps = (arr) => {
    const actions = [];
    let currentArr = [...arr];
    let comparisons = 0, swaps = 0;
    let sortedIndices = new Set();
    
    actions.push({ snapshot: [...currentArr], message: 'Starting Merge Sort...', activeLine: 2, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });

    const mergeSortHelper = (L, R, offset) => {
      let i = 0, j = 0, k = offset;
      
      while (i < L.length && j < R.length) {
        comparisons++;
        actions.push({ snapshot: [...currentArr], message: `Merging: Comparing ${L[i].val} and ${R[j].val}`, activeLine: 9, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [k], pointers: { [k]: 'k' } });
        if (L[i].val <= R[j].val) {
          currentArr[k] = L[i];
          i++;
        } else {
          currentArr[k] = R[j];
          j++;
        }
        actions.push({ snapshot: [...currentArr], message: `Placed ${currentArr[k].val} in position ${k}`, activeLine: 11, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [k], pointers: { [k]: 'k' } });
        k++;
      }
      while (i < L.length) {
        currentArr[k] = L[i];
        actions.push({ snapshot: [...currentArr], message: `Placed remaining ${L[i].val} in position ${k}`, activeLine: 16, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [k], pointers: { [k]: 'k' } });
        i++; k++;
      }
      while (j < R.length) {
        currentArr[k] = R[j];
        actions.push({ snapshot: [...currentArr], message: `Placed remaining ${R[j].val} in position ${k}`, activeLine: 18, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [k], pointers: { [k]: 'k' } });
        j++; k++;
      }
      
      if (offset === 0 && k === currentArr.length) {
        for(let z = 0; z < currentArr.length; z++) sortedIndices.add(z);
      }
    };

    const doMergeSort = (arrSlice, offset) => {
      if (arrSlice.length > 1) {
        let mid = Math.floor(arrSlice.length / 2);
        let L = arrSlice.slice(0, mid);
        let R = arrSlice.slice(mid);
        actions.push({ snapshot: [...currentArr], message: `Dividing array at mid=${mid}`, activeLine: 3, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });
        
        doMergeSort(L, offset);
        doMergeSort(R, offset + mid);
        mergeSortHelper(L, R, offset);
      }
    };

    doMergeSort([...currentArr], 0);
    actions.push({ snapshot: [...currentArr], message: 'Array is sorted!', activeLine: 17, comparisons, swaps, sortedIndices: new Set([...Array(currentArr.length).keys()]), activeIndices: [], pointers: {} });
    return actions;
  };

  const generateQuickSortSteps = (arr) => {
    const actions = [];
    let currentArr = [...arr];
    let comparisons = 0, swaps = 0;
    let sortedIndices = new Set();
    
    actions.push({ snapshot: [...currentArr], message: 'Starting Quick Sort...', activeLine: 2, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });

    const doQuickSort = (low, high) => {
      if (low < high) {
        let pivotObj = currentArr[high];
        actions.push({ snapshot: [...currentArr], message: `Selected pivot ${pivotObj.val} at index ${high}`, activeLine: 4, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [high], pointers: { [high]: 'pivot' } });
        
        let i = low - 1;
        for (let j = low; j < high; j++) {
          comparisons++;
          actions.push({ snapshot: [...currentArr], message: `Comparing ${currentArr[j].val} with pivot ${pivotObj.val}`, activeLine: 5, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [j, high], pointers: { [j]: 'j', [high]: 'pivot', ...(i >= low ? {[i]: 'i'} : {}) } });
          if (currentArr[j].val < pivotObj.val) {
            i++;
            swaps++;
            let temp = currentArr[i];
            currentArr[i] = currentArr[j];
            currentArr[j] = temp;
            if (i !== j) {
               actions.push({ snapshot: [...currentArr], message: `${currentArr[i].val} < pivot, swapping with ${currentArr[j].val}`, activeLine: 6, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [i, j], pointers: { [i]: 'i', [j]: 'j', [high]: 'pivot' } });
            }
          }
        }
        swaps++;
        let temp = currentArr[i + 1];
        currentArr[i + 1] = currentArr[high];
        currentArr[high] = temp;
        sortedIndices.add(i + 1);
        actions.push({ snapshot: [...currentArr], message: `Placed pivot ${pivotObj.val} in correct position ${i + 1}`, activeLine: 7, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [i + 1], pointers: { [i+1]: 'pivot' } });
        
        let pi = i + 1;
        doQuickSort(low, pi - 1);
        doQuickSort(pi + 1, high);
      } else if (low === high) {
        sortedIndices.add(low);
        actions.push({ snapshot: [...currentArr], message: `Element at ${low} is in correct position`, activeLine: 2, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [low], pointers: {} });
      }
    };

    doQuickSort(0, currentArr.length - 1);
    actions.push({ snapshot: [...currentArr], message: 'Array is sorted!', activeLine: 8, comparisons, swaps, sortedIndices: new Set([...Array(currentArr.length).keys()]), activeIndices: [], pointers: {} });
    return actions;
  };

  const generateBucketSortSteps = (arr) => {
    const actions = [];
    let currentArr = [...arr];
    let comparisons = 0, swaps = 0;
    let sortedIndices = new Set();
    
    actions.push({ snapshot: [...currentArr], message: 'Starting Bucket Sort...', activeLine: 2, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });
    
    if (currentArr.length === 0) return actions;

    actions.push({ snapshot: [...currentArr], message: 'Finding maximum and minimum values.', activeLine: 3, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: currentArr.map((_, i) => i), pointers: {} });
    let max_val = currentArr[0].val, min_val = currentArr[0].val;
    for(let item of currentArr) {
        if(item.val > max_val) max_val = item.val;
        if(item.val < min_val) min_val = item.val;
    }
    
    let bucket_count = currentArr.length;
    actions.push({ snapshot: [...currentArr], message: `max=${max_val}, min=${min_val}. Created ${bucket_count} virtual buckets.`, activeLine: 4, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });

    let buckets = Array.from({ length: bucket_count }, () => []);
    
    for (let i = 0; i < currentArr.length; i++) {
        let num = currentArr[i].val;
        let idx = Math.floor((num - min_val) / ((max_val - min_val + 1) / bucket_count));
        buckets[idx].push(currentArr[i]);
        actions.push({ snapshot: [...currentArr], message: `Calculated index ${idx} for ${num}. Moving to virtual bucket.`, activeLine: 8, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [i], pointers: { [i]: 'i' } });
    }

    actions.push({ snapshot: [...currentArr], message: `Sorting elements inside individual buckets.`, activeLine: 9, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [], pointers: {} });
    for (let b of buckets) {
        b.sort((x, y) => {
            comparisons++;
            return x.val - y.val;
        });
    }

    let k = 0;
    for (let b_idx = 0; b_idx < buckets.length; b_idx++) {
        let b = buckets[b_idx];
        for (let item of b) {
            swaps++;
            currentArr[k] = item;
            sortedIndices.add(k);
            actions.push({ snapshot: [...currentArr], message: `Pulling ${item.val} from Bucket ${b_idx} back into main array at index ${k}`, activeLine: 13, comparisons, swaps, sortedIndices: new Set(sortedIndices), activeIndices: [k], pointers: { [k]: 'k' } });
            k++;
        }
    }

    actions.push({ snapshot: [...currentArr], message: 'Array is sorted!', activeLine: 15, comparisons, swaps, sortedIndices: new Set([...Array(currentArr.length).keys()]), activeIndices: [], pointers: {} });
    
    return actions;
  };

  const handlePlayPause = () => {
    if (currentStepIndex >= actions.length - 1) {
      setCurrentStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    if (currentStepIndex < actions.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handleStepBackward = () => {
    setIsPlaying(false);
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  const currTheory = theories[algorithm];
  const currentAction = actions[currentStepIndex] || { snapshot: inputArray, message: 'Ready to sort', activeLine: null, comparisons: 0, swaps: 0, sortedIndices: new Set(), activeIndices: [], pointers: {} };
  const codeLines = currTheory.code.split('\n');
  const activeLineText = currentAction.activeLine && currentAction.activeLine <= codeLines.length 
    ? codeLines[currentAction.activeLine - 1].trim() 
    : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '24px', paddingBottom: '40px' }}>
      
      {/* Control Panel */}
      <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.4rem' }}>Algorithm Visualization</h3>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              <select 
                value={algorithm} 
                onChange={(e) => setAlgorithm(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-color)', fontWeight: 'bold' }}
              >
                <option value="bubble">Bubble Sort</option>
                <option value="selection">Selection Sort</option>
                <option value="insertion">Insertion Sort</option>
                <option value="merge">Merge Sort</option>
                <option value="quick">Quick Sort</option>
                <option value="bucket">Bucket Sort</option>
              </select>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '8px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Array Size:</label>
                <input 
                  type="number" 
                  min="2" 
                  max="8" 
                  value={inputArray.length}
                  onChange={handleInputSizeChange}
                  style={{ width: '50px', background: 'transparent', border: 'none', color: 'white', fontWeight: 'bold' }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {inputArray.map((item, idx) => (
              <input
                key={item.id}
                type="number"
                value={item.val}
                onChange={(e) => handleElementChange(idx, e.target.value)}
                style={{
                  width: '50px',
                  height: '50px',
                  textAlign: 'center',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '1.1rem',
                  fontWeight: 'bold'
                }}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Visualizer Body */}
      <div style={{ display: 'flex', gap: '24px', flexDirection: 'column' }}>
        
        {/* Playback Controls & Info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '16px 24px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-outline" onClick={handleReset} style={{ padding: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <RotateCcw size={18} /> Reset
            </button>
            <button className="btn btn-outline" onClick={handleStepBackward} disabled={currentStepIndex === 0} style={{ padding: '8px' }}>
              <SkipBack size={18} />
            </button>
            <button className="btn btn-primary" onClick={handlePlayPause} style={{ padding: '8px 24px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {isPlaying ? <Pause size={18} /> : <Play size={18} />} {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button className="btn btn-outline" onClick={handleStepForward} disabled={currentStepIndex >= actions.length - 1} style={{ padding: '8px' }}>
              <SkipForward size={18} />
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '16px' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Speed</span>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={speed} 
                onChange={(e) => setSpeed(parseInt(e.target.value))} 
                style={{ width: '100px' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            <div>Step: <strong style={{ color: 'white' }}>{currentStepIndex} / {actions.length > 0 ? actions.length - 1 : 0}</strong></div>
            <div>Comparisons: <strong style={{ color: 'white' }}>{currentAction.comparisons}</strong></div>
            <div>Swaps: <strong style={{ color: 'white' }}>{currentAction.swaps}</strong></div>
          </div>
        </div>

        {/* Array Visualization Area */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '30px',
          padding: '80px 20px 60px 20px',
          minHeight: '280px',
          background: 'rgba(0,0,0,0.2)',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Action Message Log */}
          <div style={{ position: 'absolute', top: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 20, width: '100%' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--secondary-accent)', textAlign: 'center', maxWidth: '80%', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              {currentAction.message}
            </div>
            {activeLineText && (
              <div style={{ 
                background: 'rgba(30, 30, 30, 0.9)', 
                padding: '6px 16px', 
                borderRadius: '8px', 
                border: '1px solid rgba(239, 68, 68, 0.3)', 
                fontFamily: 'monospace', 
                fontSize: '0.95rem', 
                color: '#ef4444', 
                boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
                backdropFilter: 'blur(4px)'
              }}>
                <span style={{color: '#d4d4d4', marginRight: '8px', opacity: 0.5}}>Line {currentAction.activeLine}:</span>
                {activeLineText}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '16px', position: 'relative', marginTop: '30px' }}>
            {currentAction.snapshot.map((item, idx) => {
              const isActive = currentAction.activeIndices.includes(idx);
              const isSorted = currentAction.sortedIndices.has(idx);
              const pointerLabel = currentAction.pointers?.[idx];
              
              let bgColor = 'var(--primary-color)';
              if (isSorted) bgColor = 'var(--success-color)';
              if (isActive) bgColor = 'var(--accent-color)';

              return (
                <motion.div 
                  key={item.id}
                  layout
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 24,
                    mass: 0.8
                  }}
                  style={{
                    position: 'relative',
                    width: '60px',
                    height: '60px',
                    backgroundColor: bgColor,
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: '1.5rem',
                    boxShadow: isActive ? '0 0 20px rgba(245, 158, 11, 0.5)' : '0 4px 10px rgba(0,0,0,0.3)',
                    border: '2px solid rgba(255,255,255,0.1)',
                    zIndex: isActive ? 10 : 1
                  }}
                  animate={{
                    y: isActive ? -15 : 0,
                    scale: isActive ? 1.05 : 1
                  }}
                >
                  {item.val}
                  
                  {/* Pointer Label (i, j, pivot, etc) */}
                  <AnimatePresence>
                    {pointerLabel && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: -10 }}
                        style={{
                          position: 'absolute',
                          bottom: '-32px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: 'var(--secondary-accent)',
                          color: '#000',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontSize: '0.85rem',
                          fontWeight: 'bold',
                          whiteSpace: 'nowrap',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                        }}
                      >
                        {pointerLabel}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px' }}>
        <div style={{ flex: 1, background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px' }}>
          <h4 style={{ marginTop: 0, color: 'var(--primary-color)', fontSize: '1.2rem' }}>{algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Sort Theory</h4>
          <p style={{ lineHeight: '1.6', color: 'var(--text-color)' }}>{currTheory.desc}</p>
          
          <div style={{ display: 'flex', gap: '24px', marginTop: '16px', marginBottom: '24px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px' }}>
            <div>
              <strong style={{ color: 'var(--text-muted)' }}>Time Complexity:</strong> <br/><span style={{ color: 'var(--accent-color)', fontSize: '1.1rem', fontWeight: 'bold' }}>{currTheory.time}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--text-muted)' }}>Space Complexity:</strong> <br/><span style={{ color: 'var(--accent-color)', fontSize: '1.1rem', fontWeight: 'bold' }}>{currTheory.space}</span>
            </div>
          </div>
        </div>
        
        <div style={{ flex: 1.5, background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px' }}>
          <h5 style={{ marginTop: 0, marginBottom: '16px', color: 'var(--primary-color)', fontSize: '1.1rem' }}>Algorithm Code execution</h5>
          <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#1e1e1e' }}>
            <SyntaxHighlighter 
              language="python" 
              style={vscDarkPlus}
              customStyle={{ margin: 0, padding: '16px', fontSize: '14px' }}
              wrapLines={true}
              showLineNumbers={true}
              lineProps={(lineNumber) => {
                const style = { display: 'block' };
                if (currentAction.activeLine === lineNumber) {
                  style.backgroundColor = 'rgba(239, 68, 68, 0.3)';
                  style.borderLeft = '3px solid #ef4444';
                  style.paddingLeft = '8px';
                } else {
                  style.paddingLeft = '11px';
                }
                return { style };
              }}
            >
              {currTheory.code}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortingVisualizer;
