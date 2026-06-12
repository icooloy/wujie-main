# 构建阶段
FROM node:20-alpine AS builder

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/web-main/package.json apps/web-main/
COPY packages/types/package.json packages/types/
COPY packages/utils/package.json packages/utils/
COPY packages/http/package.json packages/http/
COPY packages/store/package.json packages/store/

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm build

# 生产阶段
FROM nginx:alpine

COPY apps/web-main/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/apps/web-main/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
