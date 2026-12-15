// Chinese source messages are the stable lookup keys and the complete zh-CN catalog.
// Keep placeholders identical across languages. Product data is never translated here.
import { scanResultMessages } from './scanResults.ts'
import { connectivityMessages } from './connectivity.ts'
import { historyMessages } from './history.ts'
import { monitorTaskMessages } from './monitorTasks.ts'
import { monitorEgressMessages } from './monitorEgress.ts'
import { settingsNavigationMessages } from './settingsNavigation.ts'
export const en = {
  ...settingsNavigationMessages,
  ...monitorEgressMessages,
  ...monitorTaskMessages,
  容量不足: 'Insufficient capacity',
  候选与保留容量: 'Candidate and retention capacity',
  '按 {p0} 个已选候选估算保留容量': 'Estimated retention for {p0} selected candidates',
  原始记录: 'Raw records',
  小时聚合: 'Hourly aggregates',
  '约 {p0} / {p1} 天': 'About {p0} / {p1} days',
  '覆盖所设天数预计需要原始 {p0} 条、聚合 {p1} 条。':
    'The configured duration needs an estimated {p0} raw records and {p1} hourly records.',
  '条数上限不足，历史可能提前淘汰：原始还差 {p0} 条，聚合还差 {p1} 条。':
    'Record limits may expire history early: short by {p0} raw records and {p1} hourly records.',
  '按实际勾选数量计算，不按候选上限计算。原始估算含当前节点检查；确认、复测与旧序列另占容量，实际可保留时间可能更短。':
    'Uses actual selections, not the candidate limit. The raw estimate includes current-node checks; confirmations, retests and older series use additional capacity, so actual retention may be shorter.',
  '所需容量超过允许上限，请缩短保留天数或减少候选。':
    'Required capacity exceeds the allowed limits. Reduce retention days or the number of candidates.',
  '补足容量，尽量预留 20% 余量': 'Fill capacity, allowing 20% headroom where possible',
  '仅填入条数草稿，不降低已有上限；点击保存保留策略后生效。':
    'Only fills the draft record limits, without lowering existing caps. Save the retention policy to apply.',
  '可在监控设置的保留策略中补足容量，保存监控方案不会自动更改保留策略。':
    'Increase capacity in monitoring retention settings. Saving a monitoring plan does not change the retention policy.',
  '保留策略读取失败，暂不能估算容量。':
    'Could not read the retention policy. Capacity estimates are unavailable.',
  '容量已填入草稿，请保存保留策略后生效。':
    'Capacity limits filled in the draft. Save the retention policy to apply.',
  无法读取监控保留策略: 'Could not read the monitoring retention policy',
  '经典 Geist': 'Classic Geist',
  '雾蓝 Ocean': 'Ocean',
  '鸢尾 Iris': 'Iris',
  '北境 Nord': 'Nord',
  中性黑白: 'Neutral monochrome',
  冷灰与清晰蓝: 'Cool gray and blue',
  灰紫与鸢尾蓝: 'Mauve and iris',
  蓝灰与冰蓝: 'Blue gray and frost',
  '选择后立即生效，偏好仅保存在当前浏览器。':
    'Changes apply immediately and are saved only in this browser.',
  配色方案: 'Color palette',
  明暗模式: 'Appearance mode',
  浅色: 'Light',
  跟随系统: 'System',
  正在启动扫描: 'Starting scan',
  扫描未启动: 'Scan did not start',
  '确认新任务前保留上次结果。': 'Previous results stay available until the new task is confirmed.',
  '正在提交扫描请求，等待任务确认…': 'Submitting the scan request, waiting for confirmation…',
  '请检查错误提示后重新扫描，上次结果仍可查看。':
    'Check the error and retry the scan. Previous results are still available.',
  '停止请求已提交，等待扫描确认；已返回的结果会保留。':
    'Stop requested, waiting for the scan to confirm. Returned results will be kept.',
  '当前批次继续完成，之后不再启动新批次。也可立即停止。':
    'The current batch will finish without starting another. You can also stop immediately.',
  '扫描不改变当前节点。请比较结果，再确认选择。':
    'Scanning keeps the current node unchanged. Compare the results, then confirm a selection.',
  '已返回的数据保留供查看；重新扫描完成后可选择节点。':
    'Returned data stays available. Complete a new scan before selecting a node.',
  等待任务确认: 'Awaiting confirmation',
  请重新尝试: 'Please try again',
  '已完成探测任务 {p0} / {p1}': 'Probe tasks completed {p0} / {p1}',
  '第 {p0} / {p1} 批': 'Batch {p0} / {p1}',
  '正在提交停止请求…': 'Submitting stop request…',
  已请求批次结束后停止: 'Stop after batch requested',
  '一次启用，后台持续运行。默认加入当前叶子节点及最近扫描候选。':
    'Enable once to keep monitoring in the background. The current leaf node and recent scan candidates are selected by default.',
  监控候选上限: 'Monitoring candidate limit',
  '可设为 1–{p0} 个，默认 6 个。提高上限后，手动勾选需要监控的节点。':
    'Set 1–{p0} candidates; the default is 6. After increasing the limit, select the additional nodes to monitor.',
  '请输入 1–{p0} 的整数。': 'Enter a whole number from 1 to {p0}.',
  '已选 {p0} 个，超过上限 {p1} 个。请取消部分选择或提高上限；已选节点不会自动移除。':
    'You selected {p0} nodes, exceeding the limit of {p1}. Deselect nodes or increase the limit; selections are never removed automatically.',
  '部分已选节点不再可用，请刷新候选或移除后保存。':
    'Some selected nodes are no longer available. Refresh candidates or remove them before saving.',
  '移除 {p0}': 'Remove {p0}',
  '每个节点探测 {p0} 个目标。基准采样每 2 分钟，当前节点附加检查每 30 秒；预计约 {p1} 次探测/天，确认请求另计。后台共享预算为每分钟 {p2} 次。':
    'Each node probes {p0} targets. Baselines run every 2 minutes, with extra checks on the current node every 30 seconds: about {p1} probes/day, excluding confirmations. The shared background budget is {p2} requests/minute.',
  '节点越多，探测与存储开销越高。慢响应或扫描占用可能造成缺测；缺测不会计为节点失败。':
    'More nodes increase probe and storage costs. Slow responses or foreground scans may cause missing samples; these do not count as node failures.',
  '监控候选上限必须为 1–30 的整数':
    'The monitoring candidate limit must be a whole number from 1 to 30',
  '已选节点超过候选上限，请减少节点或提高上限':
    'Selected nodes exceed the candidate limit. Remove nodes or increase the limit',
  '请选择至少 1 个叶子节点，且不超过候选上限':
    'Select at least one leaf node without exceeding the candidate limit',
  '监控模板须包含 1–6 个探测目标，请调整服务模板':
    'Monitoring profiles must contain 1–6 probe targets. Adjust the service profile',
  '正在加载页面…': 'Loading page…',
  页面加载失败: 'Could not load this page',
  '请检查网络后重试。如果服务刚刚更新，请重新加载页面。':
    'Check your connection and try again. If the service was just updated, reload the page.',
  重试加载: 'Retry loading',
  重新加载页面: 'Reload page',
  有未保存的修改: 'You have unsaved changes',
  '有未保存的修改。确定放弃修改并离开此页？':
    'You have unsaved changes. Discard them and leave this page?',
  '确定放弃未保存的修改？': 'Discard unsaved changes?',
  筛选与排序: 'Filters and sorting',
  指标: 'Metric',
  ...scanResultMessages,
  ...connectivityMessages,
  ...historyMessages,
  'Token 仅保留在当前页面内存中，刷新后需重新输入。':
    "The token stays only in this page's memory. Enter it again after reloading.",
  '更换 Controller 地址后，请输入新密钥或选择不使用密钥。公网 Controller 请在 YAML 中配置。':
    'After changing the Controller address, enter a new secret or choose no secret. Configure public Controllers in YAML.',
  '更换 Controller 地址后，请输入新密钥或选择不使用密钥':
    'After changing the Controller address, enter a new secret or choose no secret.',
  '服务器密钥仅用于 YAML 中的 Controller；更换地址后，请输入新密钥或选择不使用密钥':
    'The server secret is only for the Controller in YAML. After changing the address, enter a new secret or choose no secret.',
  'Controller 目标必须是本机或私网地址；其他目标请在 YAML 中配置':
    'The Controller must use a loopback or private address. Configure other destinations in YAML.',
  '无法解析 Controller 地址': 'Could not resolve the Controller address.',
  验证过程警告: 'Verification warnings',
  出口验证: 'Egress verification',
  验证: 'Verification',
  '出口验证：{message}': 'Egress verification: {message}',
  '警告保留在本次扫描历史中，节点验证结果单独显示。':
    "Warnings are retained in this scan's history. Node verification results are shown separately.",
  '无法确认探测组已恢复，请到 Controller 核对当前选择。':
    'Could not confirm that the probe group was restored. Check its current selection in the Controller.',
  '探测组已被其他操作改选，已跳过恢复，请核对当前选择。':
    'Another operation changed the probe group. Restoration was skipped; check its current selection.',
  '未能恢复探测组，请到 Controller 核对当前选择。':
    'Could not restore the probe group. Check its current selection in the Controller.',
  '恢复探测组请求失败，请到 Controller 核对当前选择。':
    'The request to restore the probe group failed. Check its current selection in the Controller.',
  '无法确认专用选择器当前节点，验证已停止':
    "Could not confirm the probe selector's current node. Verification stopped.",
  '探测期间选择发生变化，验证证据已丢弃':
    'The selection changed during probing. Verification evidence was discarded.',
  '探测组恢复未确认，已停止后续验证':
    'Probe group restoration is unconfirmed. Further verification stopped.',
  可多选: 'Select multiple',
  开源项目: 'Open source project',
  '在新标签页打开 Mihomo Smart Selector 开源项目':
    'Open the Mihomo Smart Selector project in a new tab',
  服务重启: 'Service restart',
  重启服务: 'Restart service',
  '正在重启服务…': 'Restarting service…',
  '连接配置已保存，重启后生效。': 'Connection settings are saved and will apply after restarting.',
  '重新读取已保存的配置，并恢复后台监控。':
    'Reload saved settings and resume background monitoring.',
  '请先保存或重新加载连接编辑，并结束正在运行的扫描。':
    'Save or reload connection edits and finish active scans first.',
  确认重启服务: 'Confirm service restart',
  '页面会短暂断开，后台监控会暂停并在重启后恢复。Clash / Mihomo 内核继续运行。':
    'The page will briefly disconnect. Background monitoring will pause and resume after the restart. The Clash / Mihomo core will keep running.',
  '正在等待服务恢复，请保留此页面。': 'Waiting for the service to return. Keep this page open.',
  '服务已重启，已重新读取保存的配置。': 'The service restarted and reloaded the saved settings.',
  刷新服务状态: 'Refresh service status',
  '当前仍使用原连接。结束扫描后，点击下方“重启服务”应用已保存的配置。':
    'The original connection is still active. After finishing scans, click Restart service below to apply saved settings.',
  '无法读取服务状态，请重试': 'Could not read service status. Please retry.',
  '有扫描正在运行，请等待完成或停止扫描后重启服务':
    'A scan is running. Wait for it to finish or stop it before restarting the service.',
  '尚未确认服务恢复，请刷新状态；若仍不可用，请查看启动窗口的错误信息。':
    'Service recovery is not yet confirmed. Refresh its status; if it remains unavailable, check the error in the launch window.',
  '重启失败，请检查服务状态': 'Restart failed. Check the service status.',
  '服务正在重启，请等待恢复': 'The service is restarting. Wait for it to return.',
  '此实例不支持页面重启，请在启动终端中重启服务':
    'This instance does not support restarting from the page. Restart it in the launch terminal.',
  跨站重启请求被拒绝: 'Cross-site restart request rejected.',
  '重启请求必须使用 JSON': 'Restart requests must use JSON.',
  请确认重启服务: 'Confirm the service restart.',
  '服务实例已更新，请重新加载页面后操作':
    'The service instance changed. Reload the page before continuing.',
  '无法读取有效配置，重启未执行；请检查配置文件后重试':
    'The configuration is invalid or unreadable. Restart was not performed. Check the configuration file and retry.',
  '监听地址、访问权限或存储位置已改变，请在启动终端中重启服务':
    'The listener, access permissions, or storage path changed. Restart the service in the launch terminal.',
  '无法读取已保存的连接或密钥，重启未执行；请修正连接配置后重试':
    'Saved connection settings or credentials could not be read. Restart was not performed. Correct the connection settings and retry.',
  '此组有可扫描节点，但没有节点符合当前筛选。请清除地区或 Provider 筛选后重试。':
    'This group has scannable nodes, but none match the current filters. Clear region or Provider filters and retry.',
  '此组通过下级策略组选择节点。请选择实际包含节点的下级 Selector，继续使用当前测试服务。':
    'This group selects nodes through child policy groups. Choose a child Selector that directly contains nodes to continue with the same test service.',
  '此组没有可直接扫描的代理节点，也未找到符合筛选的下级 Selector。可清除筛选，或在 Mihomo 配置中添加直接引用节点或 Provider 的 select 组。':
    'This group has no directly scannable proxy nodes or matching child Selector. Clear the filters, or add a select group that directly references nodes or a Provider in the Mihomo configuration.',
  扫描目标路径: 'Scan target path',
  '本次扫描与后续切换针对 {group}；其他使用此组的服务也可能受影响。上级策略组的当前选择保持不变。':
    "This scan and subsequent switches target {group}; other services using this group may also be affected. The parent group's current selection stays unchanged.",
  '返回 {group}': 'Return to {group}',
  扫描兼容性提示: 'Scan compatibility guidance',
  选择实际包含节点的策略组: 'Choose a group that directly contains nodes',
  '选择下级组只调整扫描目标，不会立即扫描或切换节点。测试服务与筛选条件保持不变。':
    'Choosing a child group only changes the scan target. It does not start a scan or switch a node. The test service and filters stay the same.',
  当前选择路径: 'Current selection path',
  '{count} 个候选': '{count} candidates',
  '改为扫描 {group}': 'Scan {group} instead',
  '下级组可能被多个服务共用。后续确认切换时，请核对实际目标组。':
    'A child group may be shared by multiple services. Check the actual target group before confirming a switch.',
  清除扫描筛选: 'Clear scan filters',
  扫描预检: 'Scan preflight',
  'Mihomo Controller is unreachable': 'The Mihomo Controller is unreachable.',
  'Mihomo 连接': 'Mihomo connection',
  'Controller 端口必须在 1–65535 之间': 'Controller port must be between 1 and 65,535.',
  '扫描不属于当前 Controller，请重新扫描':
    'This scan does not belong to the current Controller. Start a new scan.',
  '切换记录不属于当前 Controller，请连接原 Controller 后核对':
    'This switch record belongs to another Controller. Reconnect to the original Controller before reconciling it.',
  重新加载: 'Reload',
  'Mihomo 连接配置': 'Mihomo connection settings',
  '填写本服务可访问的 Controller 地址。测试通过后保存，重启本服务即可使用新连接。':
    'Enter a Controller address reachable from this service. Test and save it, then restart this service to apply the connection.',
  当前使用: 'Currently using',
  '已保存更改 · 待重启': 'Changes saved · Restart required',
  '当前扫描和监控继续使用原连接。请结束任务后重启 Mihomo Smart Selector；刷新网页不会应用连接配置。':
    'Scans and monitoring still use the original connection. Finish your tasks, then restart Mihomo Smart Selector; refreshing this page will not apply the connection settings.',
  '测试通过 · Mihomo {version}。仅验证当前填写的连接，尚未应用。':
    'Test passed · Mihomo {version}. The entered connection was verified but has not been applied.',
  '正在读取连接配置…': 'Loading connection settings…',
  'Controller 地址': 'Controller address',
  '例如 http://192.168.1.1:9090。127.0.0.1 指运行本服务的机器。':
    'For example, http://192.168.1.1:9090. The address 127.0.0.1 refers to the machine running this service.',
  '连接超时（秒）': 'Connection timeout (seconds)',
  密钥操作: 'Secret action',
  保留已配置密钥: 'Keep configured secret',
  输入新密钥: 'Enter a new secret',
  不使用密钥: 'Use no secret',
  使用服务器密钥: 'Use server secret',
  '已保存：{source}': 'Saved: {source}',
  新密钥: 'New secret',
  隐藏密钥: 'Hide secret',
  显示密钥: 'Show secret',
  '已保存的密钥不会回显到浏览器。输入的新密钥仅保存在服务端；留用现有密钥请选择“保留已配置密钥”。':
    'Saved secrets are never returned to the browser. New secrets are stored only on the server; choose “Keep configured secret” to retain the existing one.',
  保存连接配置: 'Save connection',
  '正在保存…': 'Saving…',
  '正在测试…': 'Testing…',
  测试连接: 'Test connection',
  '恢复 YAML 默认连接': 'Restore YAML connection defaults',
  '图形界面保存的连接优先于 YAML；恢复默认也需重启。测试只读取版本信息，不保存配置或切换节点。':
    'Connection settings saved here override YAML; restoring defaults also requires a restart. Testing only reads version information, without saving settings or switching nodes.',
  未配置密钥: 'No secret configured',
  已保存密钥: 'Secret saved',
  '服务器密钥（环境变量 / 密钥文件）': 'Server secret (environment / secret file)',
  '连接配置已保存，请重启本服务后生效。':
    'Connection settings saved. Restart this service to apply them.',
  '连接配置已保存，与当前连接一致。': 'Connection settings saved and match the active connection.',
  '无法读取或保存连接配置，请重试': 'Could not load or save connection settings. Please retry.',
  'Controller 连接请在上方单独配置；监听地址与访问权限仍由服务器配置管理。':
    'Configure the Controller connection above; the server configuration still manages listening addresses and access permissions.',
  '首次使用读取 YAML 默认值；保存后，本页运行参数优先于 YAML。Controller 连接请在上方单独配置；监听地址与访问权限仍由服务器配置管理。':
    'YAML supplies the initial defaults; saved runtime settings take precedence. Configure the Controller connection above; listening addresses and access permissions remain in the server configuration.',
  '连接配置已被其他页面更新，请重新加载后再保存':
    'Another page updated the connection settings. Reload before saving.',
  只有更换密钥时才能提交新密钥: 'A new secret may only be submitted when replacing the secret.',
  请选择有效的密钥操作: 'Select a valid secret action.',
  'Controller 地址必须是无用户名、密码、查询参数或片段的完整 HTTP(S) URL':
    'Enter a complete HTTP(S) Controller URL without a username, password, query or fragment.',
  '连接超时必须在 1–30 秒之间': 'Connection timeout must be between 1 and 30 seconds.',
  '密钥必须是非空单行文本，且不超过 4096 字节':
    'The secret must be a non-empty single line of at most 4,096 bytes.',
  '无法读取服务器密钥，请检查密钥文件或输入新密钥':
    'Could not read the server secret. Check the secret file or enter a new secret.',
  '无法创建 Controller 连接': 'Could not create the Controller connection.',
  '连接测试失败，请检查 Controller 地址、密钥和网络；测试最多等待 10 秒':
    'Connection test failed. Check the Controller address, secret and network; testing waits up to 10 seconds.',
  '无法保存连接配置，请检查服务端存储目录权限':
    'Could not save connection settings. Check permissions on the server storage directory.',
  '连接配置暂不可用，请重启服务后重试':
    'Connection settings are unavailable. Restart the service and retry.',
  跨站连接配置请求被拒绝: 'Cross-origin connection settings requests are not allowed.',
  '连接配置请求必须使用 JSON': 'Connection settings requests must use JSON.',
  收起详情: 'Close',
  '按{column}升序排列': 'Sort {column} ascending',
  '按{column}降序排列': 'Sort {column} descending',
  '恢复原始顺序（{column}）': 'Restore original order ({column})',
  '查看 {node} 详情': 'View details for {node}',
  '方案修订 {p0}：{p1} 个节点，监控运行={p2}，自动切换={p3}':
    'Plan revision {p0}: nodes {p1}, monitoring={p2}, auto switch={p3}',
  无效事件范围或分页大小: 'Invalid event range or page size.',
  无效游标: 'Invalid cursor.',
  '监控范围变化，结束此段观察，不代表网络恢复':
    'The monitoring scope changed. This observation ended without establishing network recovery.',
  观测序列不存在: 'The observation series does not exist.',
  '明细1–30天，聚合7–365天且不少于明细，事件7–365天；明细上限1000–1000000，聚合上限1000–100000':
    'Raw records: 1–30 days. Aggregates: 7–365 days and no shorter than raw retention. Events: 7–365 days. Record limits: 1,000–1,000,000 raw and 1,000–100,000 aggregates.',
  '保留策略已变化，请重新读取': 'The retention policy changed. Reload it.',
  '聚合尚未完成，保留唯一证据；请等待聚合后继续监控或提高容量上限':
    'Aggregation is incomplete, so unique evidence is retained. Wait for aggregation before resuming monitoring, or increase the capacity limit.',
  无效时间范围: 'Invalid time range.',
  '观测不足或环境异常，暂不能确认此段异常是否恢复':
    'Insufficient observations or environment issues prevent confirming recovery.',
  连续两轮新观测已不再满足共同异常条件:
    'Two consecutive rounds of new observations no longer meet the correlated incident conditions.',
  '监控暂停或范围变化，结束此段观察；不代表网络恢复':
    'Monitoring paused or its scope changed. This observation ended without establishing network recovery.',
  界面语言: 'Interface language',
  扫描: 'Scan',
  监控: 'Monitor',
  节点: 'Nodes',
  历史: 'History',
  设置: 'Settings',
  '已回读确认切换到 {p0}': 'Controller confirmed switch to {p0}',
  '读取超时，请重试': 'The request timed out. Please retry.',
  '请求超时，操作结果尚未确认；请刷新状态或到选择历史核对':
    'The request timed out and the outcome is unconfirmed. Refresh the status or check switch history.',
  下载失败: 'Download failed',
  '导出响应为空，可能已被外部下载器接管，请检查下载器。':
    'The export response is empty. Check whether an external download manager took over.',
  '导出数据不完整，请重试。': 'The export data is incomplete. Please retry.',
  '导出文件格式异常，请重试。': 'The exported file has an unexpected format. Please retry.',
  扫描工作台: 'Scan workbench',
  为所选服务找到更稳定的节点: 'Find more reliable nodes for your selected service',
  持续监控: 'Monitoring',
  '查看持续采样、节点健康与故障记录': 'Track ongoing probes, node health and incidents',
  节点目录: 'Node catalog',
  '按地区、来源与协议查找节点': 'Find nodes by region, provider and protocol',
  选择历史: 'Switch history',
  '核对节点切换与 Controller 回读结果': 'Review node switches and Controller confirmations',
  偏好设置: 'Settings',
  '管理服务配置、存储与界面偏好': 'Manage service configuration, storage and appearance',
  '输入局域网访问 token。': 'Enter the token for LAN access.',
  安全连接: 'Connect securely',
  跳至主内容: 'Skip to main content',
  主导航: 'Main navigation',
  项目版本: 'Project version',
  'Controller 已连接': 'Controller connected',
  'Controller 不可用': 'Controller unavailable',
  '扫描手动选择 · 监控可自动切换': 'Scan: manual selection · Monitor: optional auto switch',
  切换到深色主题: 'Switch to dark theme',
  切换到明亮主题: 'Switch to light theme',
  深色: 'Dark',
  明亮: 'Light',
  '{p0}主题': '{p0} theme',
  外观: 'Appearance',
  '主题偏好保存在当前浏览器。': 'Theme preferences are saved in this browser.',
  切换主题: 'Toggle theme',
  扫描安全: 'Scan safety',
  '可达性与时延扫描不切换业务选择器。严格状态/正文验证默认关闭，只有配置独立的探测选择器和本地代理后才会运行。':
    'Reachability and latency scans leave the traffic selector unchanged. Strict status and body checks are disabled by default and require a dedicated probe selector and local proxy.',
  确认切换节点: 'Confirm node switch',
  '将 {p0} 的当前节点切换为：': 'Switch the current node in {p0} to:',
  '性能评分 {p0} / 90 · {p1}': 'Performance score {p0} / 90 · {p1}',
  '严格验证：{p0} · 地区验证：{p1}': 'Strict check: {p0} · Region check: {p1}',
  取消: 'Cancel',
  正在切换: 'Switching',
  确认切换: 'Confirm switch',
  复测此节点: 'Retest this node',
  选择此节点: 'Select this node',
  '确认后切换，不自动切换': 'Switch only after confirmation',
  候选详情: 'Candidate details',
  暂列第一: 'Current leader',
  最高评分: 'Highest score',
  已选候选: 'Selected candidate',
  '未知 Provider': 'Unknown provider',
  候选决策摘要: 'Candidate decision summary',
  与当前节点的本次测量比较: 'Compare with the current node in this scan',
  '当前节点，可继续观察或复测': 'Current node. Keep observing or run a retest.',
  '符合当前切换条件，确认后执行': 'Eligible to switch after confirmation.',
  性能评分: 'Performance score',
  候选性能评分: 'Candidate performance score',
  当前节点: 'Current node',
  当前与候选指标: 'Current and candidate metrics',
  当前: 'Current',
  候选: 'Candidate',
  'P95 时延': 'P95 latency',
  本次未测: 'Not measured',
  成功率: 'Success rate',
  历史记录未提供: 'Not in historical record',
  '采样时间：{p0}': 'Measured: {p0}',
  '有效至：{p0}': 'Valid until: {p0}',
  '当前节点证据：{p0}': 'Current node evidence: {p0}',
  服务验证: 'Service checks',
  可达性: 'Reachability',
  严格验证: 'Strict check',
  地区验证: 'Region check',
  服务限制: 'Service restrictions',
  性能得分拆解: 'Performance breakdown',
  可靠性: 'Reliability',
  抖动: 'Jitter',
  '样本不足 · 0 / 10': 'Insufficient samples · 0 / 10',
  地区: 'Region',
  '传输范围：{p0}': 'Transport scope: {p0}',
  '等待第一个节点完成检测，结果将实时出现。':
    'Results will appear as soon as the first node finishes.',
  '开始扫描，或点击排名中的节点查看详情。':
    'Start a scan or select a ranked node to view its details.',
  列表分页: 'List pagination',
  '共 {p0} 项 · 每页 50 项': 'Total: {p0} · 50 per page',
  上一页: 'Previous',
  页码: 'Page',
  下一页: 'Next',
  事件读取失败: 'Could not load events',
  诊断状态读取失败: 'Could not load diagnostic status',
  '保留策略已保存，按小时执行；未聚合的唯一证据不会被删除。':
    'Retention policy saved. It runs hourly and preserves unique evidence that has not been aggregated.',
  保存失败: 'Save failed',
  读取失败: 'Could not load data',
  '诊断包已生成；请检查 manifest 中的截断和缺测说明。':
    'Diagnostic bundle generated. Check the manifest for truncation and missing-data notes.',
  导出失败: 'Export failed',
  事件时间线: 'Event timeline',
  诊断与存储: 'Diagnostics and storage',
  'Provider 共同异常': 'Correlated provider incidents',
  '当前没有已确认的共同异常提示。至少三个可比较候选、80% 失败并连续两轮新观测才会形成提示。':
    'No correlated incident is currently confirmed. A warning requires at least three comparable candidates, an 80% failure rate and two consecutive rounds of new observations.',
  '{p0} / {p1} 个可比较节点异常（监控 {p2} 个）':
    'Unhealthy: {p0} / {p1} comparable nodes ({p2} monitored)',
  '首次 {p0} · 最近 {p1}': 'First seen: {p0} · Latest: {p1}',
  关联事件历史: 'Correlated incident history',
  已恢复: 'Recovered',
  监控范围变化: 'Monitoring scope changed',
  观测不足: 'Insufficient observations',
  疑似共同异常: 'Suspected correlated incident',
  统一故障时间线: 'Unified incident timeline',
  刷新事件: 'Refresh events',
  '按所选观察窗口读取。节点、环境、方案与切换事件按时间排列；同一秒用事件标识保持稳定顺序。':
    'Events follow the selected observation window. Node, environment, plan and switch events are ordered by time, with event IDs breaking ties within the same second.',
  事件类型: 'Event type',
  全部类型: 'All types',
  节点或策略组: 'Node or selector group',
  筛选已加载事件: 'Filter loaded events',
  '当前已加载 {p0} 条，匹配 {p1} 条。筛选作用于已加载记录；可继续加载更早事件。':
    'Loaded: {p0} · Matching: {p1}. Filters apply to loaded records. Load older events to expand the search.',
  '正在读取事件…': 'Loading events…',
  '已加载记录中没有匹配事件。': 'No matching events in the loaded records.',
  关闭事件详情: 'Close event details',
  未知原节点: 'Unknown previous node',
  未知目标: 'Unknown target',
  定位此事件的趋势: 'Locate this event in the trend',
  '此事件没有明确的观测序列，保留事件详情，不推断关联节点。':
    'This event has no identified observation series. Its details are retained without inferring a related node.',
  前往选择历史核对切换: 'Verify the switch in switch history',
  查看事件: 'View event',
  查看详情: 'View details',
  定位趋势: 'Locate trend',
  读取中: 'Loading',
  加载更早事件: 'Load older events',
  存储与保留策略: 'Storage and retention',
  '明细 {p0} 条': 'Raw records: {p0}',
  '小时聚合 {p0} 条': 'Hourly aggregates: {p0}',
  '整个数据库 {p0}': 'Database: {p0}',
  '待聚合 {p0} 个小时（含当前尚未封存的小时）；最近聚合 {p1}。':
    'Hours pending aggregation: {p0}, including the current open hour. Last aggregation: {p1}.',
  '最早明细 {p0}；最早聚合 {p1}。缺少方案定义的旧记录 {p2} 条，不进入正式排名。':
    'Oldest raw record: {p0}; oldest aggregate: {p1}. Legacy records without a plan definition: {p2}; they are excluded from ranking.',
  原始记录保留天数: 'Raw record retention (days)',
  小时聚合保留天数: 'Hourly aggregate retention (days)',
  事件保留天数: 'Event retention (days)',
  原始记录上限: 'Maximum raw records',
  小时聚合上限: 'Maximum hourly aggregates',
  '时间或数量上限先到时清理最旧记录；明细须先完成聚合。清理按小时执行，短期可能超过上限。改小策略会缩短可查询历史。':
    'The oldest records are removed when either the age or count limit is reached, after raw records are aggregated. Cleanup runs hourly, so limits may be temporarily exceeded. Lower limits shorten the available history.',
  保存保留策略: 'Save retention policy',
  重新读取策略: 'Reload policy',
  导出故障诊断包: 'Export diagnostic bundle',
  '选择本地时间范围，最多7天；未修改默认时间时导出点击下载时的最近一小时。默认使用包内一致别名；不会导出凭据、地址、原始错误文本、连接列表或聊天内容。':
    'Choose a local time range of up to 7 days. Unchanged defaults export the hour before you click download. Consistent aliases are used by default. Credentials, addresses, raw error text, connection lists and chat content are excluded.',
  诊断开始时间: 'Diagnostic start time',
  诊断结束时间: 'Diagnostic end time',
  '包含真实节点、Provider、策略组及模板名称':
    'Include actual node, provider, selector group and template names',
  '包含无法关联方案的旧记录（仍使用匿名标识，不用于排名）':
    'Include legacy records without a related plan (anonymous IDs; excluded from ranking)',
  '最多导出20,000条样本和2,000条事件，达到上限会在 manifest 中明确标注。诊断文件仅下载到本机。':
    'Exports include up to 20,000 samples and 2,000 events. The manifest records any truncation. The bundle is downloaded only to this device.',
  处理中: 'Processing',
  下载诊断包: 'Download bundle',
  健康评分依据: 'Health score evidence',
  '/ 100 · HTTPS 健康分': '/ 100 · HTTPS health score',
  暂定: 'Provisional',
  '覆盖 {p0} · 有效 {p1} / {p2} 个基准时隙': 'Coverage: {p0} · Valid baseline slots: {p1} / {p2}',
  '观测 {p0} / {p1}': 'Observed: {p0} / {p1}',
  评分口径与分项: 'Scoring rules and breakdown',
  '可用性 {p0} / 70 · 连续性 {p1} / 20 · 延迟 {p2} / 10。':
    'Availability {p0} / 70 · Continuity {p1} / 20 · Latency {p2} / 10.',
  '完整跨过所选窗口且覆盖率 ≥ 80% 后标记数据充足。额外复测与切换前检查不进入健康分；本分数与扫描工作台的 90 分性能评分分别计算。':
    'Data is sufficient after spanning the full window with at least 80% coverage. Extra retests and pre-switch checks do not contribute to this score. It is calculated separately from the workbench performance score out of 90.',
  历史读取失败: 'Could not load history',
  '目标观测序列已不可用，请重新选择。':
    'The selected observation series is unavailable. Select another series.',
  '事件时间无效，无法定位趋势。': 'The event time is invalid, so its trend cannot be located.',
  趋势读取失败: 'Could not load the trend',
  节点趋势与历史: 'Node trends and history',
  '历史记录按节点与测量定义分开保存，移出监控列表后仍可查看。':
    'History is stored by node and measurement definition. It remains available after a node leaves the monitoring list.',
  观测序列: 'Observation series',
  目标序列不可用: 'Selected series unavailable',
  暂无观测序列: 'No observation series',
  '已定位事件：{p0}': 'Located event: {p0}',
  '显示包含此事件的 1 小时范围；蓝线与描边色块标出事件时间。':
    'Showing the one-hour range containing this event. The blue line and outlined block mark its time.',
  返回最近观察窗口: 'Return to the latest window',
  '尚无观测序列，首次采样后可查看历史。':
    'No observation series yet. History will appear after the first sample.',
  '刷新失败，保留上次数据：': 'Refresh failed. Previous data retained: ',
  '正在更新，当前显示上次数据…': 'Updating; showing previous data…',
  '正在读取趋势…': 'Loading trend…',
  当前监控序列: 'Active monitoring series',
  '历史序列，未参与当前方案': 'Historical series, outside the current plan',
  '· {p0} · 首次纳入 {p1}': '· {p0} · First included: {p1}',
  '成功 {p0}': 'Successful: {p0}',
  '失败 {p0} 段': 'Failure incidents: {p0}',
  趋势图图例: 'Trend chart legend',
  'P50 · 中位延迟': 'P50 · Median latency',
  'P95 · 95% 成功样本不超过此延迟': 'P95 · 95% of successful samples are at or below this latency',
  '灰色竖虚线 · 相关事件发生时间': 'Gray vertical dashes · Related event time',
  '{p0} 延迟趋势，P50 与 P95，仅连接有成功样本的区间':
    'Latency trend for {p0}: P50 and P95, connecting only intervals with successful samples',
  '事件所在时段：{p0} · 成功 {p1} / 失败 {p2} / 缺测 {p3}':
    'Event interval: {p0} · Successful {p1} / Failed {p2} / Missing {p3}',
  '灰色竖虚线标记节点状态、环境状态、方案变更或切换事件；悬停虚线或点击下方事件查看详情。最多显示最近 12 个相关标记，完整记录见事件时间线。':
    'Gray vertical dashes mark node, environment, plan or switch events. Hover a line or select an event below for details. Up to 12 recent markers are shown; the event timeline contains the full record.',
  '折线断开表示该时段没有成功样本，不表示零延迟；下方灰色色块表示存在缺测，与事件虚线含义不同。':
    'A gap in the line means there are no successful samples for that interval, not zero latency. Gray blocks below indicate missing samples and have a different meaning from event markers.',
  '{p0}：成功 {p1} / 失败 {p2} / 未知 {p3}；参考 {p4}':
    '{p0}: successful {p1} / failed {p2} / unknown {p3}; expected {p4}',
  '{p0}，成功{p1}，失败{p2}，未知{p3}，参考{p4}':
    '{p0}, successful {p1}, failed {p2}, unknown {p3}, expected {p4}',
  '绿色成功 · 红色存在失败 · 灰色存在缺测 · 空心尚未纳入。1小时视图按2分钟展示，其他视图按小时汇总；可聚焦或悬停查看计数。':
    'Green: success · Red: failures present · Gray: missing samples · Outline: not yet included. The 1-hour view uses 2-minute intervals; other views use hourly aggregates. Focus or hover for counts.',
  '方案变更记录（最近 {p0} 条）': 'Plan changes (latest {p0})',
  '修订 {p0} · {p1}': 'Revision {p0} · {p1}',
  运行: 'Running',
  暂停: 'Paused',
  开启: 'On',
  关闭: 'Off',
  '{p0} · 自动切换{p1}': '{p0} · Auto switch: {p1}',
  健康: 'Healthy',
  疑似异常: 'Suspected issue',
  不可用: 'Unavailable',
  恢复观察: 'Recovering',
  '未知 / 缺测': 'Unknown / missing',
  尚无记录: 'No records yet',
  天: 'days',
  小时: 'hours',
  节点状态: 'Node status',
  环境状态: 'Environment status',
  方案变更: 'Plan change',
  'Provider 关联': 'Provider correlation',
  自动切换: 'Auto switch',
  手动选择: 'Manual selection',
  短期观察: 'Short-term observation',
  '1 小时只展示观测指标': 'The 1-hour window shows observations only',
  积累中: 'Collecting data',
  '等待 100 个有效基准样本': 'Waiting for 100 valid baseline samples',
  数据充足: 'Sufficient data',
  '暂定分 · 覆盖或跨度不足': 'Provisional · Insufficient coverage or duration',
  概览: 'Overview',
  节点详情: 'Node details',
  监控设置: 'Monitor settings',
  '最近 7 天': 'Last 7 days',
  '最近 1 小时': 'Last hour',
  '最近 24 小时': 'Last 24 hours',
  尚未启用: 'Not enabled',
  '存储异常 · 已停止采样': 'Storage error · Sampling stopped',
  已暂停: 'Paused',
  等待环境恢复: 'Waiting for environment recovery',
  后台监控中: 'Monitoring in background',
  无法读取候选: 'Could not load candidates',
  '监控已保存。关闭页面后，路由器仍会持续采样。':
    'Monitoring saved. The router will continue sampling after you close this page.',
  '已继续监控，缺测期间不会补造样本。':
    'Monitoring resumed. No samples are fabricated for the gap.',
  '监控已暂停，历史记录保留。': 'Monitoring paused. History is retained.',
  监控已暂停: 'Monitoring paused',
  操作失败: 'Operation failed',
  '已开启故障自动切换：当前节点确认不可用时，选择健康候选中基准成功率最高者。':
    'Automatic failover enabled. When the current node is confirmed unavailable, the healthy candidate with the highest baseline success rate is selected.',
  '已关闭故障自动切换，继续监控并保留手动选择。':
    'Automatic failover disabled. Monitoring and manual selection remain available.',
  设置失败: 'Could not update the setting',
  '复测已排队，受后台预算限制；结果更新健康状态，不替换长期评分样本。':
    'Retest queued within the background probe budget. It updates health status without replacing long-term scoring samples.',
  复测失败: 'Retest failed',
  '{p0}。页面数据可能已过期。': '{p0}. The displayed data may be stale.',
  '上次成功读取：{p0}。': 'Last successful update: {p0}.',
  重新读取: 'Reload',
  跟随当前节点: 'Follow current node',
  开启跟随: 'Enable following',
  '临时跟随 · 不计入候选名单': 'Following temporarily · outside the candidate list',
  '无法识别当前叶子节点，自动切换保护不可用。':
    'Cannot identify the current leaf node. Automatic failover is unavailable.',
  '当前节点未受监控，无法触发自动切换。':
    'The current node is not monitored and cannot trigger failover.',
  等待当前节点探测结果: 'Waiting for the current node probe',
  当前节点已纳入自动切换监控: 'Current node monitored for automatic failover',
  '临时监控名单外的当前节点，不改变备用候选名单。是否自动切换由下方开关控制。':
    'Temporarily monitor the current node outside the candidate list without changing the backups. The switch below controls automatic failover.',
  故障自动切换: 'Automatic failover',
  '长期 HTTPS 健康记录 · {p0} · 长连接未验证':
    'Long-term HTTPS health · {p0} · Long-lived connections unverified',
  暂停监控: 'Pause monitoring',
  继续监控: 'Resume monitoring',
  调整监控方案: 'Edit monitoring plan',
  监控视图: 'Monitoring views',
  观察窗口: 'Time window',
  '尚未创建监控方案。': 'No monitoring plan has been created.',
  前往监控设置: 'Open monitor settings',
  '正在读取路由器上的监控记录…': 'Loading monitoring records from the router…',
  创建第一个监控方案: 'Create your first monitoring plan',
  '一次启用，后台持续运行。默认加入当前叶子节点及最近扫描候选；最多六个探测目标组合。':
    'Enable once to keep monitoring in the background. The current leaf node and recent scan candidates are included by default, with up to six node-target combinations.',
  监控策略组: 'Monitored selector group',
  选择策略组: 'Select a group',
  监控服务模板: 'Monitoring service profile',
  选择服务: 'Select a service',
  搜索监控候选: 'Search monitoring candidates',
  '输入节点名称…': 'Enter a node name…',
  '{p0} / {p1} 已选': 'Selected: {p0} / {p1}',
  刷新候选: 'Refresh candidates',
  '正在核实策略组与候选身份…': 'Verifying the selector group and candidate identities…',
  选择监控节点: 'Select nodes to monitor',
  当前选择: 'Current selection',
  独立节点: 'Standalone node',
  '没有匹配的候选；请调整搜索或检查策略组。':
    'No matching candidates. Adjust your search or check the selector group.',
  '基准采样每 2 分钟；当前节点附加检查每 30 秒。预计约 {p0} 次探测/天，确认请求另计；最多 12 次后台探测/分钟。':
    'Baseline sampling runs every 2 minutes; the current node is checked every 30 seconds. About {p0} probes/day, excluding confirmation requests, with a maximum of 12 background probes/minute.',
  '暂停、继续同一方案保留评分。调整候选列表会保留未变化节点的历史；模板或节点身份改变时分开记录，可在历史序列中查看。':
    'Pausing and resuming the same plan preserves scores. Editing candidates retains history for unchanged nodes. Profile or identity changes create separate historical series.',
  正在保存: 'Saving',
  保存并监控: 'Save and monitor',
  开始监控: 'Start monitoring',
  取消调整: 'Cancel changes',
  '正在读取所选观察窗口，请稍候。': 'Loading the selected time window…',
  策略组当前选择: 'Current group selection',
  '等待 Controller 回读': 'Waiting for Controller confirmation',
  '当前选择不在监控列表或为嵌套策略组，请调整方案加入实际叶子节点。':
    'The current selection is outside the monitoring list or is a nested group. Add the actual leaf node to the plan.',
  '组选择不代表已有连接已迁移。': 'Changing the selection does not migrate existing connections.',
  查看当前节点趋势: 'View current node trend',
  需要关注: 'Needs attention',
  '{p0} 个异常 / 恢复观察 · {p1} 个缺测': 'Unhealthy / recovering: {p0} · Missing: {p1}',
  已开启: 'Enabled',
  已关闭: 'Disabled',
  '自动切换：{p0}': 'Auto switch: {p0}',
  '{p0} · 查看趋势': '{p0} · View trend',
  查看事件时间线: 'View event timeline',
  '1 小时观测指标': '1-hour observations',
  '7 天 HTTPS 健康分': '7-day HTTPS health score',
  '24 小时 HTTPS 健康分': '24-hour HTTPS health score',
  '评分与证据范围 · {p0}': 'Scoring and evidence scope · {p0}',
  '可用性 70 · 连续性 20 · 延迟 10': 'Availability 70 · Continuity 20 · Latency 10',
  '少于 100 个有效样本显示积累中。完整覆盖所选时间跨度且覆盖率 ≥ 80% 后标记数据充足；1 小时只展示观测指标。':
    'Fewer than 100 valid samples show as collecting data. Data is sufficient after spanning the full window with at least 80% coverage. The 1-hour window shows observations only.',
  '长期排名 · {p0}': 'Long-term ranking · {p0}',
  '当前健康节点优先。额外复测不覆盖历史失败；自动切换使用成功率排序，与长期分排序独立。':
    'Healthy nodes rank first. Extra retests do not erase historical failures. Automatic failover ranks by success rate, independently of the long-term score.',
  去工作台复测并选择: 'Retest and select in workbench',
  '下次基准采样：{p0} · Controller 回读：{p1}':
    'Next baseline sample: {p0} · Controller readback: {p1}',
  最近基准采样: 'Recent baseline samples',
  '每节点最多展示最近 60 条记录；悬停或聚焦查看时间与结果。覆盖率会计入没有记录的时隙，色块不代表连续在线。':
    'Up to 60 recent records per node. Hover or focus for time and result. Coverage includes empty slots; the blocks do not prove continuous connectivity.',
  '最近采样：{p0}': 'Latest sample: {p0}',
  失败: 'Failed',
  成功: 'Successful',
  毫秒: 'ms',
  缺测: 'Missing',
  '尚无基准采样。': 'No baseline samples yet.',
  '最近成功：{p0} · 绿色成功 / 红色失败 / 灰色未知':
    'Last success: {p0} · Green: success / Red: failure / Gray: unknown',
  '当前节点连续失败并确认不可用时，从当前健康且近期有成功样本的监控节点中选择近 24 小时成功率最高者；并列时选 P95 更低者。':
    'When repeated failures confirm the current node is unavailable, choose the healthy monitored node with recent successful samples and the highest 24-hour success rate. Lower P95 breaks ties.',
  '切换前再测一次；没有可用候选时不切换。自动切换距最近一次切换至少间隔 2 分钟，结果不确定时停止自动重试，可在“选择历史”核对。暂停监控也会暂停自动切换。':
    'Retest before switching; do not switch without an available candidate. Automatic switches must be at least 2 minutes apart. An uncertain outcome stops automatic retries and can be checked in switch history. Pausing monitoring also pauses automatic switching.',
  编辑监控方案: 'Edit monitoring plan',
  '· 当前方案创建于 {p0}': '· Current plan created: {p0}',
  '页面每 5 秒读取后台快照。原始记录保留 {p0} 天；支持 1h/24h/7d 分析与小时聚合。长连接未验证，同名节点换出口可能无法识别。':
    'The page reads a background snapshot every 5 seconds. Raw records are kept for {p0} days, with 1h/24h/7d analysis and hourly aggregates. Long-lived connections are unverified; exit changes under the same node name may go undetected.',
  '暂无节点记录，开始采样后会在这里显示健康状态与排名。':
    'No node records yet. Health status and rankings will appear after sampling starts.',
  监控节点长期排名: 'Long-term monitored node ranking',
  '节点 / Provider': 'Node / Provider',
  当前状态: 'Current status',
  'HTTPS 健康分与依据': 'HTTPS health score and evidence',
  '故障段 / 估算时长': 'Incidents / Estimated duration',
  操作: 'Actions',
  查看趋势: 'View trend',
  未知: 'Unknown',
  '连续失败 {p0}': 'Consecutive failures: {p0}',
  '{p0} 段': 'Incidents: {p0}',
  '约 {p0} 分钟': 'About {p0} min',
  监控复测: 'Monitoring retest',
  复测: 'Retest',
  故障段: 'Incidents',
  未知协议: 'Unknown protocol',
  '来源 $1': 'Provider $1',
  未标注来源: 'Unspecified provider',
  配置中手动指定: 'Manually set in configuration',
  根据节点名称推断: 'Inferred from node name',
  未识别到地区: 'No region identified',
  名称线索需要确认: 'Name clues need confirmation',
  '自动线路，地区可能变化': 'Automatic route; region may change',
  此类条目不适用地区推断: 'Region inference does not apply to this entry',
  其他推断来源: 'Other inference source',
  代理节点: 'Proxy nodes',
  全部条目: 'All entries',
  内置出站与提示: 'Built-ins and notices',
  已推断或指定: 'Inferred or configured',
  待确认: 'Unconfirmed',
  动态地区: 'Dynamic region',
  不适用: 'Not applicable',
  内置出站: 'Built-in outbound',
  疑似订阅提示: 'Possible subscription notice',
  动态线路: 'Dynamic route',
  '{p0}旗帜（{p1}）': '{p0} flag ({p1})',
  '名称含中转或转接线索，命中的地区可能属于入口或中转地，暂不指定出口地区。':
    'The name suggests transit or relaying. The matched region may describe an entry or relay, so no exit region is assigned.',
  '名称或旗帜指向多个地区，暂不自动选择；可通过配置中的 region_overrides 手动指定。':
    'The name or flags point to multiple regions. No region is selected automatically; use region_overrides in the configuration to set one.',
  '仅根据名称判断为疑似订阅提示，条目仍保留，可在全部条目中查看。':
    'The name suggests a subscription notice. The entry is retained and is visible under All entries.',
  '直连、拒绝等内置出站不代表固定地区的代理服务器。':
    'Built-in outbounds such as direct or reject do not represent a proxy server in a fixed region.',
  '自动线路的出口可能随服务方调度变化，名称无法提供固定地区。':
    'An automatic route may change its exit with provider scheduling. Its name cannot establish a fixed region.',
  '尚未命中地区词典，可补充地区别名或使用 region_overrides 手动指定。':
    'No region dictionary entry matched. Add a region alias or set region_overrides in the configuration.',
  '地区来自配置或节点名称，尚未验证实际出口所在地。':
    'The region comes from configuration or the node name. The actual exit location is unverified.',
  节点名称: 'Node name',
  推断地区: 'Inferred region',
  节点来源: 'Provider',
  协议: 'Protocol',
  未确定地区: 'Undetermined region',
  节点目录浏览: 'Browse node catalog',
  搜索节点: 'Search nodes',
  '名称、地区、来源或协议': 'Name, region, provider or protocol',
  '{p0}筛选（可多选）': 'Filter by {p0} (multiple selections)',
  暂无选项: 'No options',
  排序: 'Sort',
  原始顺序: 'Original order',
  名称自然排序: 'Natural name order',
  按地区: 'By region',
  按来源: 'By provider',
  按协议: 'By protocol',
  沿用扫描筛选: 'Use scan filters',
  '支持组合关键词，例如“日本 Hysteria2”。各类筛选同时生效，同类多选匹配任一项。':
    'Combine keywords, such as “Japan Hysteria2”. All filter categories apply together; multiple selections within a category match any selected value.',
  条目范围: 'Entry scope',
  地区状态: 'Region status',
  全部状态: 'All statuses',
  '已隐藏 {p0} 个内置出站及疑似订阅提示。':
    'Hidden built-in outbounds and possible subscription notices: {p0}.',
  查看全部: 'Show all',
  当前筛选条件: 'Active filters',
  '范围：{p0}': 'Scope: {p0}',
  恢复代理节点范围: 'Restore proxy node scope',
  '状态：{p0}': 'Status: {p0}',
  移除状态条件: 'Remove status filter',
  '搜索：{p0}': 'Search: {p0}',
  移除搜索条件: 'Remove search filter',
  移除此条件: 'Remove this filter',
  清除筛选: 'Clear filters',
  筛选结果: 'Matching entries',
  '个 · 目录共 {p0} 项': '· Catalog total: {p0}',
  地区为推断结果: 'Regions are inferred',
  左右滑动表格查看来源与协议: 'Scroll horizontally for provider and protocol',
  '节点列表，可滚动': 'Scrollable node list',
  '节点目录；点击名称查看详情，表头按钮可排序':
    'Node catalog. Select a name for details or a column header to sort.',
  正在查看: 'Viewing',
  没有匹配的节点: 'No matching nodes',
  暂无节点数据: 'No node data',
  '请调整上方关键词或筛选条件后重试。': 'Adjust the keywords or filters above and try again.',
  '正在加载节点目录…': 'Loading node catalog…',
  '请检查 Controller 连接及节点配置，再刷新目录。':
    'Check the Controller connection and node configuration, then refresh the catalog.',
  刷新目录: 'Refresh catalog',
  节点目录分页: 'Node catalog pagination',
  '第 {p0}–{p1} 项，共 {p2} 项': '{p0}–{p1} of {p2}',
  每页: 'Per page',
  项: 'items',
  '{p0}已复制': '{p0} copied',
  '无法访问剪贴板，请选择完整文本手动复制。':
    'Clipboard access is unavailable. Select the full text and copy it manually.',
  关闭节点详情: 'Close node details',
  复制节点名称: 'Copy node name',
  条目类型: 'Entry type',
  判断依据: 'Evidence',
  '候选地区（待确认）': 'Candidate regions (unconfirmed)',
  命中名称线索: 'Matched name clues',
  完整来源标识: 'Full provider ID',
  来源标识: 'Provider ID',
  复制来源标识: 'Copy provider ID',
  '{p0} / {p1} 次成功 · {p2}（初筛 {p3} + 复测 {p4}）{p5}':
    'Successful: {p0} / {p1} · {p2} (screening {p3} + retest {p4}){p5}',
  已复测: 'Retested',
  仅初筛: 'Screening only',
  '· 样本较少，P95 仅供参考': '· Small sample; P95 is indicative only',
  暂无同轮比较依据: 'No comparable evidence from this scan',
  当前正在使用此节点: 'This node is currently in use',
  '比较结果已过期，请复测后再比较': 'Comparison results have expired. Retest before comparing.',
  '暂无可比较的 P95 时延': 'No comparable P95 latency',
  'P95 相同': 'Same P95',
  降低: 'decreased',
  增加: 'increased',
  '{p0} · 成功率{p1}': '{p0} · Success rate {p1}',
  持平: 'unchanged',
  '{p0} {p1} 个百分点': '{p0} by {p1} percentage points',
  事件流不可用: 'Event stream unavailable',
  事件格式无效: 'Invalid event format',
  事件过大: 'Event too large',
  事件行过大: 'Event line too large',
  '读取扫描超时，正在重试': 'Scan read timed out. Retrying.',
  无法更新扫描: 'Could not update the scan',
  正在检测节点: 'Testing nodes',
  本次扫描未完成: 'This scan did not finish',
  本次扫描没有结果: 'This scan has no results',
  准备开始扫描: 'Ready to start a scan',
  '换一个节点名称，或清空搜索查看全部结果。':
    'Try another node name or clear the search to see all results.',
  '第一个节点完成后，检测结果会实时显示在这里。':
    'Results will appear here as soon as the first node finishes.',
  '检查上方扫描状态与配置，然后重新扫描。':
    'Check the scan status and configuration above, then scan again.',
  '选择目标策略组和测试服务，开始扫描后在这里比较节点。':
    'Choose a target group and test service, then start a scan to compare nodes here.',
  进行中: 'In progress',
  已完成: 'Complete',
  已停止: 'Stopped',
  已中断: 'Interrupted',
  '{p0}。保留上次结果，等待恢复。':
    '{p0}. Previous results are retained while waiting for recovery.',
  重新读取扫描: 'Reload scan',
  '活动 / 最近扫描': 'Active / recent scans',
  扫描设置: 'Scan settings',
  等待评分配置: 'Waiting for scoring profile',
  正在启动: 'Starting',
  重新扫描: 'Scan again',
  扫描配置: 'Scan configuration',
  目标策略组: 'Target group',
  '{p0}（已失效）': '{p0} (unavailable)',
  已失效: 'Unavailable',
  测试服务: 'Test service',
  自动使用绑定或推荐: 'Use binding or recommendation',
  '（待配置）': ' (setup required)',
  扫描中: 'Scanning',
  开始扫描: 'Start scan',
  高级筛选与服务绑定: 'Advanced filters and service binding',
  全部地区: 'All regions',
  '个 Provider': 'providers',
  '全部 Provider': 'All providers',
  稳定模式: 'Stable mode',
  快速模式: 'Quick mode',
  高级扫描配置: 'Advanced scan configuration',
  全部: 'All',
  模式: 'Mode',
  快速: 'Quick',
  稳定: 'Stable',
  保存绑定: 'Save binding',
  移除绑定: 'Remove binding',
  正在刷新: 'Refreshing',
  刷新策略组: 'Refresh groups',
  '每 30 秒刷新 · 扫描期间暂停刷新': 'Refreshes every 30 seconds · Paused during scans',
  '目标策略组已删除或改名，请重新选择策略组；不会自动迁移绑定。':
    'The target group was removed or renamed. Select another group; bindings are not migrated automatically.',
  '策略组不存在或不再是 Selector': 'Group is missing or is no longer a Selector',
  服务模板不存在: 'Service profile is missing',
  '失效绑定：{p0} → {p1}（{p2}）': 'Invalid binding: {p0} → {p1} ({p2})',
  移除此失效绑定: 'Remove invalid binding',
  '· {p0} 个候选 · {p1} 批': '· Candidates: {p0} · Batches: {p1}',
  探测配置与地址: 'Probe configuration and targets',
  '本次评分配置 · {p0}': 'Scoring profile · {p0}',
  '{p0} 个 HTTPS 探测': 'HTTPS probes: {p0}',
  项可用: 'available',
  项待配置: 'need setup',
  未请求: 'Not requested',
  未配置预期出口: 'Expected exit not configured',
  传输范围: 'Transport scope',
  测试目标地址: 'Test target addresses',
  公开内置探测地址: 'Public built-in probe addresses',
  '期望 HTTP {p0}': 'Expected HTTP {p0}',
  '私有目标已配置，不向 LAN 浏览器展示': 'Private target configured; hidden from LAN browsers',
  '严格验证通过；': 'strict check passed; ',
  '出口地区匹配；': 'exit region matches; ',
  '切换条件：{p0}{p1}': 'Switch requirements: {p0}{p1}',
  '评分衡量此服务的可达性、时延与稳定性；除非“严格验证”已通过，否则不把结果视为登录、解锁或播放证明。':
    'Scores measure service reachability, latency and stability. Without a passed strict check, results are not evidence of login, unlocking or playback.',
  当前不可扫描: 'Scan unavailable',
  '未发现可选择的 Selector 策略组。': 'No selectable Selector group was found.',
  '正在加载预检。': 'Loading preflight checks.',
  复测阶段: 'Retest stage',
  初筛阶段: 'Screening stage',
  '{p0} · 已完成探测任务 {p1} / {p2} · 第 {p3} / {p4} 批':
    '{p0} · Completed probes {p1} / {p2} · Batch {p3} / {p4}',
  扫描进度: 'Scan progress',
  耗时: 'Elapsed',
  预计剩余: 'Estimated remaining',
  本批结束后停止: 'Stop after this batch',
  立即停止: 'Stop now',
  实时更新中: 'Live updates',
  '页面刷新已暂停，后台扫描继续运行': 'Page updates paused; the background scan continues',
  定时刷新中: 'Polling for updates',
  '{p0} 个节点': '{p0} nodes',
  '· {p0} 个节点': '· Nodes: {p0}',
  '结果返回即更新排名，验证后分数仍可能变化':
    'Ranking updates as results arrive; checks may change scores',
  扫描不改变当前节点: 'Scanning leaves the current node unchanged',
  示例数据: 'Sample data',
  本次扫描已停止: 'This scan was stopped',
  '{p0}，已返回的数据保留供查看；重新扫描完成后可选择节点。':
    '{p0}. Received results are retained for review. Complete a new scan before selecting a node.',
  实时排名: 'Live ranking',
  '复测节点优先 · 性能满分 90 · 仅可选择符合条件的节点':
    'Retested nodes first · Performance out of 90 · Eligible nodes only',
  '结果返回即排序 · 扫描完成后可选择': 'Ranked as results arrive · Select after the scan completes',
  '搜索扫描结果…': 'Search scan results…',
  搜索扫描结果: 'Search scan results',
  定位当前节点: 'Locate current node',
  定位候选: 'Locate candidate',
  清空搜索: 'Clear search',
  节点实时排名列表: 'Live node ranking list',
  节点实时排名: 'Live node ranking',
  排名: 'Rank',
  查看: 'View',
  详情: 'details',
  '严格 · {p0}': 'Strict · {p0}',
  选择: 'Select',
  确认切换到: 'Confirm switch to',
  '可确认切换 · 查看证据与详情': 'Eligible to switch · View evidence and details',
  关闭候选详情: 'Close candidate details',
  '预计最多 {p0} 次延迟请求；初筛 {p1} 个节点，复测最多 {p2} 个（含当前节点预留名额）。':
    'Up to {p0} latency requests; {p1} nodes screened and up to {p2} retested, including a reserved slot for the current node.',
  '评分反映可达性、时延与稳定性，不代表登录、解锁或播放验证通过。':
    'Scores reflect reachability, latency and stability. They do not prove login, unlocking or playback.',
  已确认: 'Confirmed',
  未达到目标状态: 'Target state not reached',
  结果未知: 'Outcome unknown',
  已回读确认切换到: 'Controller confirmed switch to',
  '；审计更新失败，请在选择历史中核对结果。':
    '; audit update failed. Verify the outcome in switch history.',
  无法读取运行设置: 'Could not load runtime settings',
  '设置已保存，后续扫描立即使用；重启服务后仍保留。':
    'Settings saved. They apply to subsequent scans and persist across service restarts.',
  无法保存设置: 'Could not save settings',
  运行设置: 'Runtime settings',
  '保存到服务端，适用于访问此服务的所有浏览器。扫描进行中不能修改，现有扫描结果不会重新计分。':
    'Saved on the server for all browsers using this service. Settings cannot be changed during a scan; existing results are not rescored.',
  '首次使用读取 YAML 默认值；保存后，本页运行参数优先于 YAML。连接地址、密钥与监听权限仍由服务器配置管理。':
    'YAML provides the initial defaults. After saving, these runtime settings take precedence. Connection addresses, secrets and listening permissions remain in the server configuration.',
  '当前正在扫描或切换，请结束后保存设置。':
    'A scan or switch is in progress. Wait for it to finish before saving settings.',
  正在处理: 'Processing',
  保存设置: 'Save settings',
  重新加载已保存设置: 'Reload saved settings',
  可配置运行参数: 'Configurable runtime parameters',
  扫描参数: 'Scan parameters',
  全局并发节点数: 'Concurrent nodes (global)',
  同时扫描上限: 'Maximum concurrent scans',
  每批节点数: 'Nodes per batch',
  候选节点上限: 'Maximum candidate nodes',
  稳定模式采样次数: 'Samples in stable mode',
  '初筛后复测前 K 名': 'Top K nodes to retest',
  '结果有效期（秒）': 'Result validity (seconds)',
  '探测超时（毫秒）': 'Probe timeout (ms)',
  '最低切换成功率（0–1）': 'Minimum switch success rate (0–1)',
  'P50 评分阈值（毫秒）': 'P50 scoring threshold (ms)',
  'P95 评分阈值（毫秒）': 'P95 scoring threshold (ms)',
  '抖动评分阈值（毫秒）': 'Jitter scoring threshold (ms)',
  默认测试服务: 'Default test service',
  '快速模式每个地址采样一次。稳定模式先全量初筛，再对前 K 名及筛选范围内的当前节点补足采样（每个地址至少两次）；只有完成复测的节点可选择。结果过期后需要复测并再次确认。':
    'Quick mode samples each address once. Stable mode screens all nodes, then completes sampling for the top K and the current node within the filters (at least two samples per address). Only fully retested nodes are selectable. Expired results require a retest and a new confirmation.',
  真实出口地区验证: 'Actual exit region verification',
  启用真实出口地区验证: 'Enable exit region verification',
  '让探测请求经过候选节点，读取实际出口国家代码。验证出口与节点推断地区一致时获得地区加分。':
    'Route probes through the candidate to read its actual exit country code. A match with the inferred region earns region points.',
  出口验证专用探测组: 'Dedicated exit verification group',
  出口验证代理入口: 'Exit verification proxy endpoint',
  出口地区探测地址: 'Exit region probe URL',
  '探测地址须使用 HTTPS，并返回 loc=JP 这样的两位国家代码。未启用时，节点名称中的地区仍仅作为推断。':
    'The probe URL must use HTTPS and return a two-letter country code such as loc=JP. When disabled, regions in node names remain inferences only.',
  历史保留策略: 'History retention policy',
  扫描保留天数: 'Scan retention (days)',
  扫描保留数量: 'Maximum retained scans',
  审计保留天数: 'Audit retention (days)',
  审计保留数量: 'Maximum retained audit records',
  '保存后，后台按新策略清理超过期限或数量上限的已结束记录。未确认操作及其关联扫描始终保留。':
    'After saving, background cleanup removes completed records exceeding the age or count limit. Unconfirmed operations and their related scans are always retained.',
  '严格 HTTP / 正文验证': 'Strict HTTP and body checks',
  启用严格验证: 'Enable strict checks',
  '使用所选服务模板的状态码与正文规则验证。模板没有严格探测规则时，不执行此步骤。':
    'Validate using the selected service profile rules for status codes and response bodies. This step is skipped if the profile has no strict probe rules.',
  严格验证专用探测组: 'Dedicated strict-check group',
  严格验证代理入口: 'Strict-check proxy endpoint',
  严格验证节点上限: 'Maximum nodes for strict checks',
  '按排名验证预算内的前 K 个节点，其余标记为未验证。严格验证不等于帐号登录或完整流媒体解锁。':
    'Check the top K nodes within the budget; the rest remain unverified. Strict checks do not prove account login or full streaming access.',
  探测组与代理入口: 'Probe groups and proxy endpoints',
  '启用前，需要在 OpenClash / Mihomo 中准备独立 Selector 和指向它的代理入口。验证会逐个切换该探测组，结束后尝试恢复原选择；请勿填写正在承载业务的策略组。':
    'Before enabling, prepare a dedicated Selector and a proxy endpoint routed through it in OpenClash / Mihomo. Verification switches this probe group through candidates and attempts to restore its original selection afterward. Do not use a group carrying live traffic.',
  '保存会检查参数和探测组是否存在，不会创建策略组、修改 OpenClash 配置或发起验证请求。入口是否确实经过该组，需要按你的 Mihomo 配置确认。':
    'Saving validates parameters and checks that the probe group exists. It does not create groups, modify OpenClash configuration or run verification probes. Verify endpoint routing against your Mihomo configuration.',
  '127.0.0.1 指本服务所在机器。专用探测组不能同时作为本应用的业务扫描目标。':
    '127.0.0.1 refers to the machine running this service. A dedicated probe group cannot also be a traffic scan target.',
  无法读取存储状态: 'Could not load storage status',
  无法读取清理策略: 'Could not load cleanup policy',
  '已清理 {p0} 次扫描、{p1} 条审计记录。':
    'Cleanup complete. Scans removed: {p0}; audit records removed: {p1}.',
  清理失败: 'Cleanup failed',
  历史存储: 'History storage',
  '数据库 {p0} MB · WAL {p1} MB': 'Database {p0} MB · WAL {p1} MB',
  '{p0} 次扫描 · {p1} 条审计 · {p2} 条待核对':
    'Scans: {p0} · Audit records: {p1} · Unconfirmed: {p2}',
  '服务启动及每小时按已保存策略清理。运行中的扫描和待核对操作会保留；扫描运行时跳过清理。':
    'Cleanup runs at startup and hourly using the saved policy. Active scans and unconfirmed operations are retained. Cleanup is skipped while a scan runs.',
  按保留策略清理: 'Clean up using retention policy',
  刷新存储状态: 'Refresh storage status',
  确认清理历史: 'Confirm history cleanup',
  '扫描保留 {p0} 天、最多 {p1} 次；审计保留 {p2} 天、最多 {p3} 条。超出任一限制的已结束记录将被删除，无法撤销。':
    'Retain scans for {p0} days, up to {p1} scans; audit records for {p2} days, up to {p3} records. Completed records exceeding either limit will be permanently deleted.',
  '运行中任务、未确认操作及其关联扫描不参与清理。':
    'Active tasks, unconfirmed operations and their related scans are excluded.',
  确认清理: 'Confirm cleanup',
  节点切换记录: 'Node switch records',
  监控自动切换: 'Automatic monitoring switch',
  核对结果: 'Verify outcome',
  '尚无节点切换记录。': 'No node switches recorded.',
  '网络已断开，连接恢复后自动重新读取':
    'You are offline. Data will reload when the connection returns.',
  '服务重启中断了此扫描，请重新扫描。':
    'A service restart interrupted this scan. Please scan again.',
  扫描失败: 'Scan failed',
  '扫描已停止，保留已完成的结果。': 'Scan stopped. Completed results are retained.',
  '复测已完成，请检查新结果并再次确认选择。':
    'Retest complete. Review the new results and confirm your selection again.',
  无法打开扫描: 'Could not open the scan',
  扫描已中断: 'Scan interrupted',
  扫描完成: 'Scan complete',
  扫描已停止: 'Scan stopped',
  复测进行中: 'Retesting',
  正在准备出口验证: 'Preparing egress verification',
  正在验证出口: 'Verifying egress',
  正在严格验证: 'Running strict checks',
  正在汇总结果: 'Finalizing results',
  等待扫描结果可选: 'Waiting for selectable results',
  '验证全部节点出口（耗时更长）': 'Verify egress for all nodes (takes longer)',
  '确认切换将结束可选出口验证。': 'Confirming the switch will end optional egress verification.',
  '可手动选择节点，确认切换将结束可选出口验证。':
    'You can select a node now. Confirming the switch will end optional egress verification.',
  '独立探测核心没有匹配的候选节点，已跳过出口验证':
    'Egress verification skipped because the isolated probe core had no matching candidates.',
  已按手动选择结束可选出口验证: 'Manual selection ended optional egress verification.',
  未进入本轮出口验证范围: 'Outside the scope of this round of egress verification.',
  初筛进行中: 'Screening',
  准备就绪: 'Ready',
  '本次手动选择；保存绑定后下次自动使用':
    'Selected for this scan. Save a binding to reuse it automatically.',
  使用已保存的服务绑定: 'Using the saved service binding',
  '绑定已失效，请选择服务重新绑定或移除绑定':
    'The binding is invalid. Select a service to replace it or remove it.',
  '按组名推荐；可另选服务并保存绑定':
    'Recommended by group name. Choose another service and save a binding if needed.',
  '未绑定服务，当前仅使用默认探测配置': 'No service binding. Using the default probe profile.',
  '无法加载 Mihomo 数据': 'Could not load Mihomo data',
  无法恢复扫描: 'Could not restore the scan',
  已移除绑定: 'Binding removed',
  '已保存服务绑定，下次自动使用': 'Service binding saved for future scans',
  无法保存服务绑定: 'Could not save the service binding',
  无法生成扫描预检: 'Could not run scan preflight checks',
  '当前评分配置尚未完成。': 'The current scoring profile needs configuration.',
  无法开始扫描: 'Could not start the scan',
  '正在复测此节点；完成后请检查新结果并再次确认选择。':
    'Retesting this node. Review the new results and confirm your selection after it finishes.',
  将在本批结束后停止: 'The scan will stop after this batch',
  正在停止扫描: 'Stopping scan',
  无法停止扫描: 'Could not stop the scan',
  '扫描失败，请重新扫描后选择': 'Scan failed. Scan again before selecting.',
  '扫描已中断，请重新扫描后选择': 'Scan interrupted. Scan again before selecting.',
  '扫描已停止，请重新扫描后选择': 'Scan stopped. Scan again before selecting.',
  扫描完成后可选择: 'Select after the scan completes',
  '请先刷新并连接 Controller': 'Refresh and connect to the Controller first',
  扫描目标策略组已失效: 'The scan target group is unavailable',
  '该组有待核对切换，请先在选择历史中核对结果':
    'This group has an unconfirmed switch. Verify it in switch history first.',
  等待节点结果: 'Waiting for node results',
  '结果已过期，请复测此节点': 'Results expired. Retest this node.',
  节点已不属于扫描目标策略组: 'The node is no longer in the scan target group',
  '成功率低于 {p0}%': 'Success rate is below {p0}%',
  '；请检查选择历史，重试会沿用同一次请求。':
    '; check switch history. A retry will reuse the same request.',
  '响应未确认，请核对选择历史': 'Response unconfirmed. Check switch history.',
  无法核对结果: 'Could not verify the outcome',
  日本: 'Japan',
  美国: 'United States',
  韩国: 'South Korea',
  香港: 'Hong Kong',
  台湾: 'Taiwan',
  新加坡: 'Singapore',
  可达: 'Reachable',
  部分可达: 'Partially reachable',
  不可达: 'Unreachable',
  已验证: 'Verified',
  验证失败: 'Verification failed',
  服务受限: 'Service restricted',
  未配置: 'Not configured',
  未检查: 'Not checked',
  超出严格验证上限: 'Strict-check limit exceeded',
  未发现受限: 'No restrictions detected',
  地区匹配: 'Region matches',
  地区不符: 'Region mismatch',
  未验证: 'Unverified',
  专用选择器不可用: 'Dedicated selector unavailable',
  候选未加入专用选择器: 'Candidate missing from dedicated selector',
  专用选择器切换失败: 'Dedicated selector switch failed',
  本地探测代理无效: 'Invalid local probe proxy',
  可达性探测: 'Reachability probe',
  '基础 Internet 连通性': 'Basic Internet connectivity',
  '通用 HTTPS 可达性与时延；不代表任何特定业务服务可用。':
    'General HTTPS reachability and latency; does not prove that a specific service is usable.',
  'ChatGPT 服务可达性': 'ChatGPT reachability',
  '测量 ChatGPT Web 可达性与时延。严格 API 401 验证仅在专用探测选择器已配置时执行。':
    'Measure ChatGPT Web reachability and latency. Strict API 401 checks run only when a dedicated probe selector is configured.',
  'Google 服务可达性': 'Google reachability',
  'Claude 静态资源可达性': 'Claude static resource reachability',
  'Claude API 鉴权入口可达性': 'Claude API authentication endpoint reachability',
  '无密钥访问 Anthropic 模型列表接口，预期 HTTP 401；严格验证还检查 authentication_error。仅表示到达预期鉴权入口，不代表模型调用、Claude Code 登录或地区资格可用。':
    'Access the Anthropic models endpoint without a key, expecting HTTP 401; strict validation also checks authentication_error. This only indicates the expected authentication endpoint was reached, not successful model calls, Claude Code login or regional eligibility.',
  '测量 Claude 站点静态资源的可达性与时延；不代表登录、对话、Claude Code 或 API 调用可用。':
    'Measure Claude static resource reachability and latency; does not verify login, conversations, Claude Code or API calls.',
  'Gemini Web 可达性': 'Gemini Web reachability',
  '测量 Gemini Web 入口可达性与时延；不代表 Google 帐号、地区资格或模型对话可用。':
    'Measure Gemini Web entry-point reachability and latency; does not verify Google accounts, regional eligibility or model conversations.',
  'Google AI Studio API 元数据可达性': 'Google AI Studio API metadata reachability',
  '读取 Gemini API 的公开 Discovery 文档；不需要 API 密钥，不代表 AI Studio 登录或模型生成请求可用。':
    'Read the public Gemini API Discovery document without an API key; does not verify AI Studio login or model generation requests.',
  'DeepSeek 静态资源可达性': 'DeepSeek static resource reachability',
  '测量 DeepSeek 官网静态资源的可达性与时延；不代表聊天、登录或 API 调用可用。':
    'Measure DeepSeek website static resource reachability and latency; does not verify chat, login or API calls.',
  'Mistral AI 静态资源可达性': 'Mistral AI static resource reachability',
  '测量 Mistral AI 官网静态资源的可达性与时延；不代表 Le Chat、登录或 API 调用可用。':
    'Measure Mistral AI website static resource reachability and latency; does not verify Le Chat, login or API calls.',
  '测量 Google 静态连通性；不代表 Gmail、Gemini 或帐号功能可用。':
    'Measure Google static connectivity; does not prove access to Gmail, Gemini or account features.',
  'YouTube Web 可达性': 'YouTube Web reachability',
  '测量 YouTube Web 前端连通性；不代表具体视频、Premium 或地区版权可播放。':
    'Measure YouTube Web connectivity; does not verify individual videos, Premium access or regional playback rights.',
  'Google FCM API 可达性': 'Google FCM API reachability',
  '读取公开 API Discovery 文档；不会发送通知，也不需要 Google 凭据。':
    'Read the public API Discovery document without sending notifications or requiring Google credentials.',
  'GitHub API 可达性': 'GitHub API reachability',
  '读取 GitHub 限流状态；建议仅用于低频、缓存后的稳定性扫描。':
    'Read GitHub rate-limit status. Intended for infrequent, cached stability scans.',
  'Discord Gateway 可达性': 'Discord Gateway reachability',
  '读取无需登录的 Gateway 地址；不代表帐号登录、消息收发或语音可用。':
    'Read the public Gateway address; does not verify account login, messaging or voice.',
  'Apple 服务可达性': 'Apple reachability',
  '测量 App Store Web 前端可达性；不代表 iCloud、推送或帐号状态。':
    'Measure App Store Web reachability; does not verify iCloud, push notifications or account status.',
  'Apple TV+ Web 可达性': 'Apple TV+ Web reachability',
  '测量 Apple TV Web 前端可达性；不代表订阅、登入或节目播放。':
    'Measure Apple TV Web reachability; does not verify subscription access, login or playback.',
  'Netflix Web 可达性': 'Netflix Web reachability',
  '测量 Netflix Web 入口可达性；不将首页可达误判为完整解锁。':
    'Measure Netflix Web entry-point reachability without treating homepage access as full unlocking.',
  'Disney+ Web 可达性': 'Disney+ Web reachability',
  '测量 Disney+ Web 入口可达性；地区页、验证码或 403 会作为服务受限信号，而非成功。':
    'Measure Disney+ Web reachability. Region pages, CAPTCHAs and HTTP 403 indicate restrictions, not success.',
  'Max Web 可达性': 'Max Web reachability',
  '测量 Max（原 HBO Max）Web 入口可达性；不代表片库或节目播放验证。':
    'Measure the Max (formerly HBO Max) Web entry point; does not verify the catalog or playback.',
  'Prime Video Web 可达性': 'Prime Video Web reachability',
  '测量 Prime Video Web 入口可达性；实际地区应按你所用 Amazon 站点另外配置。':
    'Measure Prime Video Web reachability. Configure the region separately for your Amazon site.',
  'Steam 商店可达性': 'Steam Store reachability',
  '测量 Steam Store Web 入口可达性；不代表游戏下载、联机或游戏服务器 UDP 质量。':
    'Measure Steam Store Web reachability; does not verify downloads, multiplayer or game-server UDP quality.',
  'Spotify 服务可达性': 'Spotify reachability',
  'Web 前端用于可达性；API 401 严格验证只在专用探测选择器已配置时执行。':
    'Use the Web front end for reachability. Strict API 401 checks require a configured dedicated probe selector.',
  'TikTok Web 可达性': 'TikTok Web reachability',
  'TikTok 可能因风控或验证码返回限制页面；结果不等同于内容浏览、上传或地区解锁。':
    'TikTok may return restriction pages due to risk controls or CAPTCHAs. Results do not verify browsing, uploads or regional unlocking.',
  'Bahamut 动画疯可达性': 'Bahamut Anime reachability',
  '测量动画疯 Web 前端可达性；不代表特定动画、帐号或串流 CDN 已验证。':
    'Measure Bahamut Anime Web reachability; does not verify specific shows, account access or streaming CDNs.',
  'Microsoft 连通性': 'Microsoft connectivity',
  '使用 Microsoft Connect Test 可达性；严格正文断言只在专用探测选择器已配置时执行。':
    'Use Microsoft Connect Test for reachability. Strict body assertions require a configured dedicated probe selector.',
  '海外电商（日本）可达性': 'E-commerce reachability (Japan)',
  '测量 Amazon 日本站入口。若你使用其他国家站点，请在路由器配置中覆写此 Profile。':
    'Measure the Amazon Japan entry point. Override this profile in the router configuration if you use a different country site.',
  'Emby 私有服务': 'Private Emby service',
  '必须指向你自己的 Emby 实例，公共站点不能代表你的媒体库。':
    'Must target your own Emby instance. A public site cannot represent your media library.',
  '在 router config 中覆写 emby Profile，并使用 https://<你的-Emby-域名>/emby/System/Info/Public 的 200 探测。':
    'Override the emby profile in the router configuration and expect HTTP 200 from https://<your-Emby-domain>/emby/System/Info/Public.',
  '探测地址必须是无用户名密码的完整 HTTP(S) URL':
    'The probe address must be a complete HTTP(S) URL without a username or password.',
  '出口探测地址必须使用 HTTPS': 'The exit probe URL must use HTTPS.',
  监控服务未启动: 'The monitoring service is not running.',
  无法读取监控存储状态: 'Could not read monitoring storage status.',
  无法读取关联事件: 'Could not read correlated events.',
  无效分页大小: 'Invalid page size.',
  无法读取历史序列: 'Could not read historical series.',
  无法读取方案修订: 'Could not read plan revisions.',
  无法读取监控历史: 'Could not read monitoring history.',
  监控接口不存在: 'The monitoring endpoint does not exist.',
  'window 必须为 1h、24h 或 7d': 'The window must be 1h, 24h or 7d.',
  '监控数据正在更新，请稍后重试': 'Monitoring data is being updated. Please retry shortly.',
  '时间范围长度不能超过 90 天，结束时间不能在未来':
    'The time range must not exceed 90 days or end in the future.',
  '历史查询繁忙，请稍后刷新；日常监控和自动切换继续运行':
    'History queries are busy. Refresh shortly; monitoring and automatic switching continue.',
  请先保存监控方案: 'Save a monitoring plan first.',
  '等待当前节点确认故障及可用候选；无符合条件的候选时保持现状':
    'Waiting for a confirmed current-node failure and an eligible candidate. The selection is retained when none is eligible.',
  自动切换等待探测预算: 'Automatic switching is waiting for probe budget.',
  自动切换前复测失败: 'The retest before automatic switching failed.',
  '探测额度或 Controller 不可用，暂不切换':
    'Probe budget or the Controller is unavailable. No switch performed.',
  '自动切换前验证记录写入失败，已停止监控':
    'Could not store pre-switch verification. Monitoring stopped.',
  '已自动切换：{p0} → {p1}': 'Automatically switched: {p0} → {p1}',
  '自动切换结果未确认，请到选择历史核对后再试':
    'Automatic switch outcome is unconfirmed. Verify it in switch history before retrying.',
  服务正在停止: 'The service is shutting down.',
  '监控配置已变化，请刷新后重试': 'Monitoring configuration changed. Refresh and retry.',
  尚未创建监控: 'Monitoring has not been created.',
  '请选 1–6 个叶子节点；节点数 × 探测目标数不能超过 6':
    'Select 1–6 leaf nodes. Nodes multiplied by probe targets must not exceed 6.',
  监控节点不能重复: 'Monitoring nodes must be unique.',
  '候选已失效或不在目标组内，请刷新':
    'The candidate is unavailable or no longer belongs to the target group. Refresh the data.',
  请先启动监控: 'Start monitoring first.',
  '监控配置已变化，请刷新': 'Monitoring configuration changed. Please refresh.',
  节点不在当前监控中: 'The node is not in the current monitoring plan.',
  'Controller 与监控配置已恢复可读':
    'The Controller and monitoring configuration are readable again.',
  '环境事件写入失败，监控已暂停': 'Could not store the environment event. Monitoring paused.',
  '服务探测配置已变化，请重新保存监控，开始新的评分记录':
    'The service probe configuration changed. Save the monitoring plan again to begin a new scoring record.',
  '节点已移除或 Provider/协议身份发生变化':
    'The node was removed or its provider/protocol identity changed.',
  '已达到后台请求预算，本次未完成':
    'The background request budget was reached. This probe did not finish.',
  '手动扫描占用探测额度，本次漏测': 'A manual scan used the probe budget. This sample was missed.',
  'Controller 无法完成请求，未归因于节点':
    'The Controller could not complete the request. The failure is not attributed to the node.',
  '节点路径探测失败或超时；未定位具体故障位置':
    'The node-path probe failed or timed out. The exact failure location is unknown.',
  'HTTPS 探测成功；长连接未验证':
    'HTTPS probe succeeded; long-lived connections remain unverified.',
  '监控写入失败，已停止采样；修复存储后点击继续监控':
    'Monitoring writes failed and sampling stopped. Repair storage, then resume monitoring.',
  '监控存储维护失败，已停止采样；修复存储后点击继续监控':
    'Monitoring storage maintenance failed and sampling stopped. Repair storage, then resume monitoring.',
  扫描正在使用探测额度: 'A scan is using the probe budget.',
  '请选择已配置 HTTPS 探测的服务模板': 'Select a service profile with configured HTTPS probes.',
  'Controller 不可达，监控数据未知': 'The Controller is unreachable. Monitoring data is unknown.',
  目标策略组已失效: 'The target selector group is unavailable.',
  '无法核实 Provider 身份，暂停节点探测':
    'Could not verify provider identity. Node probing paused.',
  '诊断导出范围最多7天，结束时间不能在未来':
    'Diagnostic exports support up to 7 days and must not end in the future.',
  '诊断包超过8MiB，请缩短时间范围':
    'The diagnostic bundle exceeds 8 MiB. Choose a shorter time range.',
  '此节点仅完成初筛，请复测后选择': 'This node has only been screened. Retest before selecting.',
  '扫描结果已过期，请复测此节点后重新确认':
    'Scan results expired. Retest this node and confirm again.',
  成功率低于最低切换门槛: 'Success rate is below the minimum switch threshold.',
  此服务要求严格验证通过: 'This service requires a passed strict check.',
  此服务要求出口地区匹配: 'This service requires a matching exit region.',
  '服务模板已失效，请重新扫描': 'The service profile is unavailable. Scan again.',
  只能复测已完成扫描的节点: 'Only nodes from completed scans can be retested.',
  节点不属于该次扫描: 'The node does not belong to this scan.',
  '验证使用共享探测组，请等待当前扫描结束':
    'Verification uses a shared probe group. Wait for the current scan to finish.',
  '此选择器当前未直接包含可选择的叶子节点；为避免越过嵌套策略组，扫描已保持禁用。':
    'This selector has no directly selectable leaf nodes. Scanning remains disabled to avoid bypassing nested groups.',
  '该 Provider 所监控候选疑似共同异常；另一个 Provider 有同服务成功观测':
    'Monitored candidates from this provider may share a failure. Another provider has successful observations for the same service.',
  '所监控候选出现共同异常，但缺少跨 Provider 成功对照，不能区分共同上游与本地环境':
    'Monitored candidates share failures, but there is no successful cross-provider comparison. A shared upstream issue cannot be distinguished from a local environment issue.',
  '该策略组已有扫描，请恢复或结束现有任务':
    'This group already has a scan. Resume or finish the existing task.',
  '已达到同时扫描上限，请等待现有任务结束':
    'The concurrent scan limit has been reached. Wait for an existing task to finish.',
  '保留策略已更新，请重新确认清理': 'The retention policy changed. Confirm cleanup again.',
  扫描运行时不能清理历史: 'History cannot be cleaned up during a scan.',
  专用探测组不能作为业务扫描目标:
    'A dedicated probe group cannot be used as a traffic scan target.',
  '扫描进行中，请结束扫描后保存设置': 'A scan is running. Finish it before saving settings.',
  '设置已被其他页面更新，请重新加载后再保存':
    'Another page updated these settings. Reload before saving.',
  '后台监控正在探测，请稍后重试更改并发数，或先暂停监控':
    'Background monitoring is probing. Retry the concurrency change shortly or pause monitoring first.',
  '无法检查探测组，请确认 Controller 连接':
    'Could not check the probe group. Verify the Controller connection.',
  '专用探测组 {p0} 不存在或不是 Selector，请先在 OpenClash 配置':
    'Dedicated probe group {p0} is missing or is not a Selector. Configure it in OpenClash first.',
  无法保存运行设置: 'Could not save runtime settings.',
  '该策略组有未确认操作，请先在选择历史中核对结果':
    'This group has an unconfirmed operation. Verify its outcome in switch history first.',
  '无法保存待执行审计，未执行切换: {p0}':
    'Could not store the pending audit record. No switch performed: {p0}',
  '无法回读确认当前选择，请核对结果；不要重复提交切换':
    'Could not confirm the current selection by readback. Verify the outcome; do not submit another switch.',
  已回读确认目标节点: 'The target node was confirmed by readback.',
  '切换请求异常且当前节点与目标不符，请核对结果':
    'The switch request failed and the current node differs from the target. Verify the outcome.',
  回读时当前节点与目标不符: 'The current node differed from the target on readback.',
  '；审计更新失败，历史保留为待核对状态': '; audit update failed. History remains unconfirmed.',
  '手动操作正在进行，自动切换稍后重试':
    'A manual operation is in progress. Automatic switching will retry later.',
  自动切换等待监控启用且手动扫描结束:
    'Automatic switching is waiting for monitoring to be enabled and manual scans to finish.',
  '服务模板已变化，未执行自动切换': 'The service profile changed. No automatic switch performed.',
  '此模板要求严格/地区验证，当前自动切换证据不足，请手动验证':
    'This profile requires strict or region checks. Automatic-switch evidence is insufficient; verify manually.',
  自动切换请求标识已用于其他操作:
    'The automatic-switch request ID was already used for another operation.',
  '策略组有未确认切换，请先到选择历史核对':
    'This group has an unconfirmed switch. Verify it in switch history first.',
  '切换冷却中：距离最近一次切换需满 2 分钟':
    'Switch cooldown: wait at least 2 minutes after the previous switch.',
  目标不是此监控方案中的替代节点: 'The target is not an alternative node in this monitoring plan.',
  '节点身份或当前选择已变化，已取消本次自动切换':
    'The node identity or current selection changed. This automatic switch was cancelled.',
  '策略组选择或成员已变化，未自动覆盖':
    'The group selection or membership changed. It was not overwritten automatically.',
  '监控故障自动切换：候选按近24小时基准成功率优先，切换前复测通过':
    'Automatic monitoring failover: ranked by 24-hour baseline success rate and passed the pre-switch retest.',
  '无法保存自动切换审计，未执行切换':
    'Could not save the automatic-switch audit record. No switch performed.',
} as const
