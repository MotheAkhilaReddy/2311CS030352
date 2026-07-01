# Stage 1

## Objective

Display the top 10 unread notifications using priority and recency.

---

## Priority

Placement = 3

Result = 2

Event = 1

---

## Algorithm

1. Read notifications.
2. Filter unread notifications.
3. Assign weights.
4. Sort by:
   - Weight (Descending)
   - Time (Latest First)
5. Display first 10 notifications.

---

## Time Complexity

Filtering : O(n)

Sorting : O(n log n)

Displaying : O(10)

Overall : O(n log n)

---

## Efficient Approach

When new notifications arrive:

Store only the top 10 notifications using a Min Heap.

If the heap size becomes greater than 10, remove the lowest priority notification.

Insertion Time:

O(log 10)

which is approximately constant time.

---

## Technologies

- React
- JavaScript
- CSS
- Vite
