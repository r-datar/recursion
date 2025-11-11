#!/usr/bin/node

function iterativeFibo(totalNums) {
  let seq = [0, 1];

  if (totalNums == 0) return seq[0];
  if (totalNums == 1) return seq;
  //console.log(seq);

  for (let i = 1; i < totalNums; i++) {
    let nextNum = seq[i] + seq[i - 1];
    seq.push(nextNum);
  }
  return seq;
}

function recurFibo(totalNums) {
  //term_n = term_n_minusone - term_n_minustwo
  // t8 = t7 + t6
  //console.log("Terms", totalNums);
  //We donot use this in recursion. This condition is only when sequence is expected for 0 terms
  if (totalNums == 0) {
    return [0];
  } else if (totalNums == 1) {
    return [0, 1];
  } else {
    let callwith = totalNums - 1;
    //console.log("Now calling", callwith);
    let seq = recurFibo(callwith);
    //console.log("Returned call for ", callwith, "with seq ", seq);
    let last = seq.length - 1;
    let beforelast = seq.length - 2;
    let temp = seq[last] + seq[beforelast];
    seq.push(temp);
    return seq;
  }
}

if (process.argv.length === 2) {
  console.error("Expected -- one numeric argument!");
  process.exit(1);
}

let totalNums = +process.argv.slice(2);
if (Number.isNaN(totalNums)) {
  console.error("Expected -- numeric argument!");
  process.exit(1);
} else {
  console.log("Iteratively speaking:", iterativeFibo(totalNums));

  console.log("Recursively speaking: ", recurFibo(totalNums));
}
