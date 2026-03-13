const moves = [
  [2,1],[2,-1],[-2,1],[-2,-1],
  [1,2], [1,-2],[-1,2],[-1,-2]
]

function knightMoves(start, end){
  const queue = [[start]];
  const visited = new Set();
  visited.add(start.toString());


  while(queue.length > 0){
    const path = queue.shift();
    const [x,y] = path[path.length - 1];
      if (x === end[0] && y === end[1]){
        console.log(`You made it in ${path.length-1} moves.`);
        path.forEach(step => console.log(step));
        return path;
      }
  for (let [dx, dy] of moves) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
      const key = `${nx},${ny}`;

      if (!visited.has(key)){
        visited.add(key);
        queue.push([...path,[nx,ny]]);
      }
    }
  }
  }
} 

knightMoves([0, 0], [1, 2]);
knightMoves([0, 0], [7, 7]);