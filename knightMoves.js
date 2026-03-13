const moves = [
  [2,1],[2,-1],[-2,1],[-2,-1],
  [1,2], [1,-2],[-1,2],[-1,-2]
]

function knightMoves(start, end){
  const queue = [[start]];
  const visited = new Set();

  while(queue.length > 0){
    const path = queue.shift();
    const [x,y] = path[path.length - 1];
  }
} 