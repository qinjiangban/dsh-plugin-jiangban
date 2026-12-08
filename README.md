# Jiangban DSH Plugin

一个 DSH（DeepSeek Harness）客户端插件：让左侧栏的账号按钮**直接打开设置页**，并把「意见反馈」和「退出登录」放到设置页里更顺手的位置。

[English](README.en.md)

## 功能

- **账号按钮直达设置**：点击左下角的账号/头像按钮直接打开设置，不再弹出「设置 / 意见反馈 / 退出登录」菜单。头像、昵称、收起状态和登录态都保留。
- **意见反馈放进通用设置**：在「通用设置」的「当前版本」下方新增「意见反馈」行，点击后打开原来的飞书问卷。问卷仍会带上当前账号 UID、DSH 版本和屏幕/设备信息。
- **退出登录放进账号与余额**：在「账号与余额」页的余额卡片下方新增「退出登录」按钮。点击后先查询是否有运行中的任务，再显示对应确认框；取消不会退出。
- **保留原生账号页**：账号资料、余额、查询用量、充值等仍由 DSH 内置账号页渲染；插件只替换入口、增加反馈行，并在账号页插入退出按钮。

## 兼容性

- 在 **DSH Web / Desktop 0.2.2-rc.5** 上实测。
- 依赖 DSH 内置客户端插件 `ui-settings`、`ui-settings-general`、`ui-settings-account` 的公开 slot。
- 没有构建步骤，也不需要额外的 npm 依赖。

## 安装

### 通过 DSH 插件页

1. 把仓库克隆或下载到本地：
   ```powershell
   git clone https://github.com/qinjiangban/dsh-plugin-jiangban.git
   ```
2. 打开 DSH 的 **插件** 页，选择 **添加插件**，选中 `dsh-plugin-jiangban` 目录。
3. 在「已安装插件」中启用「Jiangban DSH Plugin」。

### 通过命令行

```powershell
dsh plugin --profile desktop add "C:\path\to\dsh-plugin-jiangban"
```

安装后如果当前窗口没有自动热更新，重开一次 DSH 窗口并确认插件已启用。

## 使用位置

- 账号按钮：左侧栏底部。
- 意见反馈：设置 → 通用设置 → 当前版本下方。
- 退出登录：设置 → 账号与余额 → 余额卡片下方。

## 实现

- 用优先级更低的 `settings.launcher` 注册替换内置账号菜单入口，点击时调用外壳提供的 `openSettings()`。
- 用 `settings.general.item`（`order: 101`）注册反馈行；内置版本行为 `order: 100`。
- 通过 `accountUi` 和 `remote.account` 读取账号资料/余额链接；退出按钮以 React Portal 插入账号页余额卡片之后，并使用 Host 的 `hasRunningAccountTasks` / `signOut`。这样可以保留原生账号页的其余部分。

## 已知限制

- 原账号菜单里的**账号通知**入口随菜单一起移除，插件不会渲染这些通知。
- 账号菜单里的**登录**项也随菜单移除；登录仍可从首次欢迎流程或「模型」设置中的登录步骤进入。
- 这是客户端界面插件，不改变服务端数据、账号权限或余额。
- 只在上述版本验证过；DSH 的 slot API 仍在快速演进，升级 DSH 后建议重新检查。

## 开发

```powershell
npm run check
```

`npm run check` 只做语法检查（`node --check`）。插件没有打包产物；修改 `client.js` 后，重新安装目录或让 DSH 的客户端热更新重新加载即可。

## 目录

```
dsh-plugin-jiangban/
├── client.js            # 浏览器端逻辑与样式
├── index.js             # Host 端空实现（插件入口）
├── cordis.patch.yml     # 插入插件行
├── package.json         # 包与 dsh.client 清单
├── icon.svg             # 插件页图标
├── locale/{en,zh}.json  # 插件页标题与描述
└── docs/DETAIL.md       # 插件详情页文档
```

## License

[MIT](LICENSE)
