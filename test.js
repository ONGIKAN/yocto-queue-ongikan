import test from 'ava';
import Queue from './index.js';

test('.enqueue()', t => {
	const queue = new Queue();
	queue.enqueue('🦄');
	t.is(queue.dequeue(), '🦄');
	queue.enqueue('🌈');
	queue.enqueue('❤️');
	t.is(queue.dequeue(), '🌈');
	t.is(queue.dequeue(), '❤️');
});

test('.dequeue()', t => {
	const queue = new Queue();
	t.is(queue.dequeue(), undefined);
	t.is(queue.dequeue(), undefined);
	queue.enqueue('🦄');
	t.is(queue.dequeue(), '🦄');
	t.is(queue.dequeue(), undefined);
});

test('.peek()', t => {
	const queue = new Queue();
	t.is(queue.peek(), undefined);
	queue.enqueue('🦄');
	t.is(queue.peek(), '🦄');
	queue.enqueue('🌈');
	t.is(queue.peek(), '🦄');
	queue.dequeue();
	t.is(queue.peek(), '🌈');
	queue.dequeue();
	t.is(queue.peek(), undefined);
});

test('.last()', t => {
	const queue = new Queue();
	t.is(queue.last(), undefined);
	queue.enqueue('🦄');
	t.is(queue.last(), '🦄');
	queue.enqueue('🌈');
	t.is(queue.last(), '🌈');
	queue.dequeue();
	t.is(queue.last(), '🌈');
	queue.dequeue();
	t.is(queue.last(), undefined);
});

test('.contains()', t => {
	const queue = new Queue();
	queue.enqueue('🦄');
	queue.enqueue('🌈');
	t.true(queue.contains('🦄'));
	t.true(queue.contains('🌈'));
	t.false(queue.contains('❤️'));
	t.false(queue.contains(undefined));
});

test('.toArray()', t => {
	const queue = new Queue();
	t.deepEqual(queue.toArray(), []);
	queue.enqueue('🦄');
	queue.enqueue('🌈');
	t.deepEqual(queue.toArray(), ['🦄', '🌈']);
	// The snapshot is a copy: mutating the returned array does not affect the queue.
	queue.toArray().push('❤️');
	t.deepEqual(queue.toArray(), ['🦄', '🌈']);
});

test('.clear()', t => {
	const queue = new Queue();
	queue.clear();
	queue.enqueue(1);
	queue.clear();
	t.is(queue.size, 0);
	queue.enqueue(1);
	queue.enqueue(2);
	queue.enqueue(3);
	queue.clear();
	t.is(queue.size, 0);
});

test('.size', t => {
	const queue = new Queue();
	t.is(queue.size, 0);
	queue.clear();
	t.is(queue.size, 0);
	queue.enqueue('🦄');
	t.is(queue.size, 1);
	queue.enqueue('🦄');
	t.is(queue.size, 2);
	queue.dequeue();
	t.is(queue.size, 1);
	queue.dequeue();
	t.is(queue.size, 0);
	queue.dequeue();
	t.is(queue.size, 0);
});

test('iterable', t => {
	const queue = new Queue();
	queue.enqueue('🦄');
	queue.enqueue('🌈');
	t.deepEqual([...queue], ['🦄', '🌈']);
});

test('.drain()', t => {
	const queue = new Queue();
	queue.enqueue('🦄');
	queue.enqueue(undefined);
	queue.enqueue('🌈');
	t.deepEqual([...queue.drain()], ['🦄', undefined, '🌈']);
	t.deepEqual([...queue], []);
	t.is(queue.size, 0);
})
