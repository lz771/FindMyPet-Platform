import { Post } from "./shared";

// Convert time into "just now" or "minutes/hours/days/months/years ago", based on the current time
export const convertTime = (date: Date) => {
    const currentDateTime = new Date();

    const sec = Math.floor((currentDateTime.getTime() - date.getTime()) / 1000);
    if (sec < 60) return "just now";

    const min = Math.floor(sec / 60)
    if (min < 60) return `${min} minute${min == 1 ? "" : "s"} ago`;

    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr} hour${hr == 1 ? "" : "s"} ago`;

    const days = Math.floor(hr / 24);
    if (days < 30) return `${days} day${days == 1 ? "" : "s"} ago`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months == 1 ? "" : "s"} ago`;

    const yr = Math.floor(months / 12);
    return `${yr} year${yr == 1 ? "" : "s"} ago`
}

// Sort posts from most recent to oldest (createdAt / lastModifiedAt) date time
export function heapSort(posts: Post[], dateType: string) {
    let heapSize = posts.length;

    // Convert object array into min heap
    for (let i = Math.floor(posts.length / 2) - 1; i >= 0; i--) {
        minHeapify(posts, i, heapSize, dateType);
    }

    // Sort the array from most recent to oldest date time
    for (let i = posts.length - 1; i >= 1; i--) {
        swap(posts, 0, i);
        heapSize--;
        minHeapify(posts, 0, heapSize, dateType);
    }
}

// Restore min heap
function minHeapify(posts: Post[], idx: number, heapSize: number, dateType: string) {
    let left = 2 * idx + 1;
    let right = 2 * idx + 2;
    let oldest = idx; // Let the parent node be the oldest node by default

    // Let the left child be the oldest node if it is older than or equal to the current oldest node
    if (left < heapSize) {
        // Conditionally compare nodes based on what date type it is (lastModifiedAt or createdAt)
        const isLeftOlderThanRoot = dateType === "lastModifiedAt"
            ? posts[left].lastModifiedAt.getTime() <= posts[oldest].lastModifiedAt.getTime()
            : posts[left].createdAt.getTime() <= posts[oldest].createdAt.getTime();

        if (isLeftOlderThanRoot) oldest = left;
    } 

    // Let the right child be the oldest node if it is older than the current oldest node
    if (right < heapSize){
    const isRightOlderThanSmallest = dateType === "lastModifiedAt"
        ? posts[right].lastModifiedAt.getTime() <= posts[oldest].lastModifiedAt.getTime()
        : posts[right].createdAt.getTime() <= posts[oldest].createdAt.getTime();

        if (isRightOlderThanSmallest) oldest = right;
    }

    // Continue to heapify the subtree until a min heap is restored
    if (oldest != idx) {
        swap(posts, idx, oldest);
        minHeapify(posts, oldest, heapSize, dateType);
    }
}

// Swap two elements in an array
function swap(posts: Post[], idx1: number, idx2: number) {
    let temp = posts[idx1];
    posts[idx1] = posts[idx2];
    posts[idx2] = temp;
}