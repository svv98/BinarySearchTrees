class Node {
    constructor(data){
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor(array){
        this.root = buildTree(this.sort(array));
    }

    sort(array){
        let sortedArray = array.sort((a, b) => (a - b));

        let k=0;
        for(let i=0; i<sortedArray.length; i++){
            if(k<1||sortedArray[i]!==sortedArray[k-1]){
                sortedArray[k]=sortedArray[i];
                k++;
            }
        }
        sortedArray=sortedArray.splice(0,k);
        return sortedArray
    }

    insert(value){
        let current = this.root;
        let last, direction;
        while(current!==null){
            last = current;
            direction=null;
            if(value<current.data){
                current = current.left;
                direction = 'left';
            }
            else if(value>current.data){
                current = current.right;
                direction = 'right';
            }
            else{
                console.log('NUMBER ALREADY IN TREE');
                break;
            }
        }
        current = new Node(value);
        if(direction=='left' && direction!=null){
            last.left=current;
        }
        else if(direction=='right' && direction!=null){
            last.right=current;
        }
        return this.root
    }

    deleteItem(value){
        
    }
}

function buildTreeRecursive(array, start, end) {
    if (start > end) return null;

    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(array[mid]);

    // Divide from middle element
    root.left = buildTreeRecursive(array, start, mid - 1);
    root.right = buildTreeRecursive(array, mid + 1, end);

    return root;
}

function buildTree(array){
    return buildTreeRecursive(array, 0, array.length - 1);
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

const arr = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
// console.log(arr.root)
// prettyPrint(arr.root)
arr.insert(68);
prettyPrint(arr.root)
