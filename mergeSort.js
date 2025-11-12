function mergeSort(unsorted) {
  //base case, last element is always sorted
  if (unsorted.length <= 1) return unsorted;

  let leftArray = halve(unsorted, "left");
  let rightArray = halve(unsorted, "right");

  leftArray = mergeSort(leftArray);
  rightArray = mergeSort(rightArray);

  return merge(leftArray, rightArray);
}

const halve = (arr, direction) => {
  const middle = Math.floor(arr.length / 2);
  if (direction == "left") return arr.slice(0, middle);
  else return arr.slice(middle);
};

function merge2(leftArray, rightArray) {
  //console.log(leftArray, "Left");
  //console.log(rightArray, "right");
  let mergedArray = [],
    i = 0,
    j = 0;
  while (leftArray.length > 0) {
    if (rightArray.length == 0) {
      mergedArray.push(leftArray[i]);
      leftArray.splice(i, 1);
    } else {
      while (rightArray.length > 0) {
        if (leftArray.length == 0) {
          mergedArray.push(rightArray[j]);
          rightArray.splice(j, 1);
        } else {
          if (leftArray[i] > rightArray[j]) {
            mergedArray.push(rightArray[j]);
            rightArray.splice(j, 1);
          } else {
            mergedArray.push(leftArray[i]);
            leftArray.splice(i, 1);
          }
        }
      }
    }
  }
  return mergedArray;
}

function merge(leftArray, rightArray) {
  let mergedArray = [],
    i = 0,
    j = 0;

  while (i < leftArray.length && j < rightArray.length) {
    if (leftArray[i] <= rightArray[j]) {
      mergedArray.push(leftArray[i]);
      i++;
    } else {
      mergedArray.push(rightArray[j]);
      j++;
    }
  }

  while (i < leftArray.length) {
    mergedArray.push(leftArray[i]);
    i++;
  }

  while (j < rightArray.length) {
    mergedArray.push(rightArray[j]);
    j++;
  }
  return mergedArray;
}

//console.log(halve([1, 2, 3, 4], "right")); // [[1, 2], [3, 4 , 5], ]

//console.log(mergeSort([27, 87, 7]));
//console.log(mergeSort([27, 17, 7]));
// console.log(mergeSort([7, 87, 71]));
//console.log(mergeSort([27, 27, 27]));
//console.log(mergeSort([27, 27, 7]));
//console.log(mergeSort([7, 17, 71]));
console.log(mergeSort([71, 67, 1]));
