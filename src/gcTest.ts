export async function runGCTest() {
  let data: any = {};

  console.log('start');

  let i = 0;

  while (i < 5000) {
    const name = Math.random().toString(36).substring(7);
    data[name] = new Array(10000).fill(Math.random());
    i++;
  }

  console.log('end');

  data = null;

  // globalThis.gc();
}
