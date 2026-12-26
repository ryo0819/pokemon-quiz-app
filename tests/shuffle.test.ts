import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shuffle } from '../src/utils/shuffle.ts';

test('同じ要素をすべて含み、元の配列を変更しない', () => {
  const input = [1, 2, 3, 4, 5];
  const result = shuffle(input);
  assert.deepEqual(input, [1, 2, 3, 4, 5]);
  assert.notEqual(result, input);
  assert.deepEqual([...result].sort((a, b) => a - b), input);
});

test('空配列と1要素の配列をそのまま返す', () => {
  assert.deepEqual(shuffle([]), []);
  assert.deepEqual(shuffle(['a']), ['a']);
});

test('乱数を差し替えると決まった並びになる', () => {
  // random() が常に 0 なら、各ステップで先頭と入れ替わる
  assert.deepEqual(shuffle([1, 2, 3, 4], () => 0), [2, 3, 4, 1]);
});

test('4択の正解の位置がほぼ均等になる', () => {
  const trials = 40000;
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < trials; i++) {
    const options = shuffle(['a', 'b', 'c', 'correct']);
    counts[options.indexOf('correct')]++;
  }
  for (const count of counts) {
    const ratio = count / trials;
    assert.ok(ratio > 0.23 && ratio < 0.27, `偏りがある: ${counts.join(', ')}`);
  }
});
