## Alphafront v2

Personal site and portfolio, built with Next.js and React. The build is a static
export, so it needs no Node server and no `.env` file.

Design reference: [DESIGN.md](DESIGN.md)

### Development

```
npm install
npm run dev
```

### Build

```
npm run build     # writes the site to out/
npm run preview   # serves out/ locally
```

### Docker

```
docker build -t personal-fe:0.1.0 .
docker run -p 5000:3000 --name personal-fe personal-fe:0.1.0
```
