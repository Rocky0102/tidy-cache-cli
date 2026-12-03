# tidy-cache-cli

A small CLI that reports stale cache directories.

## Install

```bash
curl -L https://github.com/Rocky0102/tidy-cache-cli/archive/refs/heads/main.tar.gz -o tidy.tgz
tar -xzf tidy.tgz
cd tidy-cache-cli-main
npm install -g .
```

Installing initializes the local cache index under `~/.cache/tidy-cache`.

## Usage

```bash
tidy-cache scan
```