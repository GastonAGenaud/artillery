const { test } = require('node:test');
const assert = require('node:assert');
const { Parser } = require('@oclif/core');
const RunFargateCommand = require('../../lib/cmds/run-fargate.ts').default;

test('run-fargate - --task-ephemeral-storage is parsed as a number', async (_t) => {
  const { flags } = await Parser.parse(
    ['script.yml', '--task-ephemeral-storage', '50'],
    { flags: RunFargateCommand.flags, args: RunFargateCommand.args }
  );

  // ECS rejects a string here: "STRING_VALUE cannot be converted to Integer"
  assert.strictEqual(flags['task-ephemeral-storage'], 50);
});

test('run-fargate - --task-ephemeral-storage rejects a value that is not an integer', async (_t) => {
  await assert.rejects(
    Parser.parse(['script.yml', '--task-ephemeral-storage', 'lots'], {
      flags: RunFargateCommand.flags,
      args: RunFargateCommand.args
    }),
    /Expected an integer/
  );
});
