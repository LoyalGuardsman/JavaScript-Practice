class ListNode {
    constructor(val, next = null){
        this.val = val; // the data (1, 2, 3...)
        this.next = next // The pointer to the next person in line
    }
}

//Helper to visualize the list
const printlist = (head) => {
    let curr = head;
    let result = [];
    while (curr){
        result.push(curr.val);
        curr = curr.next;
    }
    console.log(result.join(" -> "));
}

function reverseList(head){
    let finished = null
    let current = head

    while (current !== null){
        let nextTempHold = current.next
        current.next = finished
        finished = current
        current = nextTempHold
    }
    return finished
}

// Test Case: 1 -> 2 -> 3 -> 4 -> null
const list = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4))));

console.log("Original: ");
printlist(list);

const reversed = reverseList(list);

console.log("Reversed: ");
printlist(reversed);
