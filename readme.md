# yocto-queue [![](https://badgen.net/bundlephobia/minzip/yocto-queue)](https://bundlephobia.com/result?p=yocto-queue)

> Tiny queue data structure

You should use this package instead of an array if you do a lot of `Array#push()` and `Array#shift()` on large arrays, since `Array#shift()` has [linear time complexity](https://medium.com/@ariel.salem1989/an-easy-to-use-guide-to-big-o-time-complexity-5dcf4be8a444#:~:text=O(N)%E2%80%94Linear%20Time) *O(n)* while `Queue#dequeue()` has [constant time complexity](https://medium.com/@ariel.salem1989/an-easy-to-use-guide-to-big-o-time-complexity-5dcf4be8a444#:~:text=O(1)%20%E2%80%94%20Constant%20Time) *O(1)*. That makes a huge difference for large arrays.

> A [queue](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)) is an ordered list of elements where an element is inserted at the end of the queue and is removed from the front of the queue. A queue works based on the first-in, first-out ([FIFO](https://en.wikipedia.org/wiki/FIFO_(computing_and_electronics))) principle.

## ONGIKAN variant

This repository is an **ONGIKAN variant fork** of the upstream [`sindresorhus/yocto-queue`](https://github.com/sindresorhus/yocto-queue) package.

### Upstream source

- Upstream repository: [sindresorhus/yocto-queue](https://github.com/sindresorhus/yocto-queue)
- Upstream version: `1.2.2`
- Upstream commit: [`72a8fa96a9d389765cdf2bb9c6daba8302fc375d`](https://github.com/sindresorhus/yocto-queue/commit/72a8fa96a9d389765cdf2bb9c6daba8302fc375d)
- Upstream license: [MIT](https://github.com/sindresorhus/yocto-queue/blob/main/license) — Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)
- The upstream `license` file and copyright notice are retained verbatim in this repo's [`license`](./license) file.

### Changes relative to upstream

All changes are additive; upstream behavior and API are unchanged.

1. **New `last()` method** — peek at the back (tail) of the queue without removing it, symmetric to the existing `peek()` (front/head).
   - `index.js:66`; type declaration `index.d.ts:76`
2. **New `contains(value)` method** — linear membership check using SameValueZero (`Object.is`).
   - `index.js:74`; type declaration `index.d.ts:83`
3. **New `toArray()` method** — return a shallow-copy snapshot of the queue values, front to back.
   - `index.js:88`; type declaration `index.d.ts:90`
   - Tests: `test.js` (`.last()`, `.contains()`, `.toArray()` cases); type tests `index.test-d.ts`

## Install

```sh
npm install yocto-queue
```

## Usage

```js
import Queue from 'yocto-queue';

const queue = new Queue();

queue.enqueue('🦄');
queue.enqueue('🌈');

console.log(queue.size);
//=> 2

console.log(...queue);
//=> '🦄 🌈'

console.log(queue.dequeue());
//=> '🦄'

console.log(queue.dequeue());
//=> '🌈'
```

## API

### `queue = new Queue()`

The instance is an [`Iterable`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols), which means you can iterate over the queue front to back with a “for…of” loop. Using the iterator will not remove the items from the queue. If you want that, use [`drain()`](#drain) instead.

You can also use spreading to convert the queue to an array. Don't do this unless you really need to though, since it's slow.

#### `.enqueue(value)`

Add a value to the queue.

#### `.dequeue()`

Remove the next value in the queue.

Returns the removed value or `undefined` if the queue is empty.

#### `.peek()`

Get the next value in the queue without removing it.

Returns the value or `undefined` if the queue is empty.

#### `.last()`

Get the last value in the queue without removing it.

Returns the value or `undefined` if the queue is empty.

#### `.contains(value)`

Check whether the queue contains the given value. Comparison uses SameValueZero (`Object.is`).

Returns `true` if the value is in the queue, `false` otherwise.

#### `.toArray()`

Return a shallow-copy snapshot of the queue values, from front to back. Mutating the returned array does not affect the queue.

#### `.drain()`

Returns an iterator that dequeues items as you consume it.

This allows you to empty the queue while processing its items.

If you want to not remove items as you consume it, use the `Queue` object as an iterator.

#### `.clear()`

Clear the queue.

#### `.size`

The size of the queue.

## Related

- [quick-lru](https://github.com/sindresorhus/quick-lru) - Simple “Least Recently Used” (LRU) cache
