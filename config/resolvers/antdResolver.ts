/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 17:06:31
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-15 17:07:55
 * @FilePath: /react-ts/config/resolvers/antdResolver.ts
 * @Description:
 */
const componentMap = new Map([
  ['Affix', 'affix'],
  ['Anchor', 'anchor'],
  ['AnchorLink', 'anchor/link'],
  ['AutoComplete', 'auto-complete'],
  ['AutoCompleteOptGroup', 'auto-complete/opt-group'],
  ['AutoCompleteOption', 'auto-complete/option'],
  ['Alert', 'alert'],
  ['Avatar', 'avatar'],
  ['AvatarGroup', 'avatar/group'],
  ['BackTop', 'back-top'],
  ['Badge', 'badge'],
  ['BadgeRibbon', 'badge/ribbon'],
  ['Breadcrumb', 'breadcrumb'],
  ['BreadcrumbItem', 'breadcrumb/item'],
  ['BreadcrumbSeparator', 'breadcrumb/separator'],
  ['Button', 'button'],
  ['ButtonGroup', 'button/group'],
  ['Calendar', 'calendar'],
  ['Card', 'card'],
  ['Carousel', 'carousel'],
  ['Cascader', 'cascader'],
  ['Checkbox', 'checkbox'],
  ['Collapse', 'collapse'],
  ['Comment', 'comment'],
  ['DatePicker', 'date-picker'],
  ['Descriptions', 'descriptions'],
  ['Divider', 'divider'],
  ['Dropdown', 'dropdown'],
  ['Empty', 'empty'],
  ['Form', 'form'],
  ['Grid', 'grid'],
  ['Image', 'image'],
  ['Input', 'input'],
  ['InputNumber', 'input-number'],
  ['Layout', 'layout'],
  ['List', 'list'],
  ['Mentions', 'mentions'],
  ['Menu', 'menu'],
  ['Modal', 'modal'],
  ['Pagination', 'pagination'],
  ['Popconfirm', 'popconfirm'],
  ['Popover', 'popover'],
  ['Progress', 'progress'],
  ['Radio', 'radio'],
  ['Rate', 'rate'],
  ['Result', 'result'],
  ['Select', 'select'],
  ['Skeleton', 'skeleton'],
  ['Slider', 'slider'],
  ['Space', 'space'],
  ['Spin', 'spin'],
  ['Statistic', 'statistic'],
  ['Steps', 'steps'],
  ['Switch', 'switch'],
  ['Table', 'table'],
  ['TableColumn', 'table/column'],
  ['TableColumnGroup', 'table/column-group'],
  ['Tabs', 'tabs'],
  ['Tag', 'tag'],
  ['TimePicker', 'time-picker'],
  ['Timeline', 'timeline'],
  ['Tooltip', 'tooltip'],
  ['Transfer', 'transfer'],
  ['Tree', 'tree'],
  ['TreeNode', 'tree/node'],
  ['TreeSelect', 'tree-select'],
  ['Typography', 'typography'],
  ['Upload', 'upload']
]);

export function AntDesignResolver(options: { resolveIcons?: boolean } = {}) {
  return (name: string) => {
    // 图标处理逻辑保持不变
    if (options.resolveIcons && /(Outlined|Filled|TwoTone)$/.test(name)) {
      return {
        name,
        from: "@ant-design/icons"
      }
    }

    // 增强组件解析逻辑
    const component = componentMap.get(name);
    if (component) {
      return {
        name,
        from: "antd",
        sideEffects: `antd/es/${component}/style`
      }
    }
  }
}
