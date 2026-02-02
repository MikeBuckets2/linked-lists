class LinkedList {
    constructor() {
        this._head = null;
    }

    append(value) {
        const newNode = new Node(value);

        if (!this._head) {
            this._head = newNode;
            return;
        }

        let current = this._head;
        while (current.nextNode) {
            current = current.nextNode;
        }
        current.nextNode = newNode;
    }

    prepend(value) {
        this._head = new Node(value, this._head);
    }

    size() {
        let count = 0;
        let current = this._head;

        while(current) {
            count++;
            current = current.nextNode;
        }
        return count;
    }

    head() {
        return this._head?.value;
    }

    tail() {
        if (!this._head) return undefined;

        let current = this._head;
        while (current.nextNode) {
            current = current.nextNode;
        }
        return current.value;
    }
}