# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.7.0](https://github.com/penhold3r/latty-ds/compare/v1.6.1...v1.7.0) (2026-12-02)

### Bug Fixes

- **react:** add 4-anchor support and bottom sheet to RN Drawer ([6a75928](https://github.com/penhold3r/latty-ds/commit/6a7592802312480b943b6c81fa62efd0c1eb3dfc))
- **react:** add PanResponder drag to RN Slider and fix Accordion body layout ([87e3e31](https://github.com/penhold3r/latty-ds/commit/87e3e311725fc3ca64547f1d73b6fc3c3ef48fe1))
- **react:** add status bar inset to RN AppBar ([0fdc086](https://github.com/penhold3r/latty-ds/commit/0fdc0866faa3a3b8230412e7e48c32ccf883ffda))
- **react:** align RN AppBar heights with platform standards ([a5d9098](https://github.com/penhold3r/latty-ds/commit/a5d90983bf7a2f99b059e0aa4ee15ea80cf33f6e))
- **react:** align RN Checkbox and Radio with web styles and platform sizes ([a413ff6](https://github.com/penhold3r/latty-ds/commit/a413ff6ac8b2bec5a5d3448565a4c85dde297f78))
- **react:** align RN Select and Combobox heights with platform standards ([1b1b156](https://github.com/penhold3r/latty-ds/commit/1b1b15669e6fcde11744e94fd1e76f3d5bd7c5bd))
- **react:** align RN Snackbar and SnackbarGroup with web source of truth ([50c408f](https://github.com/penhold3r/latty-ds/commit/50c408fe4c77f90e236579f645e43fd2eeacc23d))
- **react:** align RN Textfield with web styles and platform heights ([7007f4f](https://github.com/penhold3r/latty-ds/commit/7007f4f7041595c5221b540192d659b251d548d3))
- **react:** apply semantic text color by default in RN Text component ([9e41033](https://github.com/penhold3r/latty-ds/commit/9e41033cf9173644df62e01b5ce5dd43390adfd6))
- **react:** fix build errors in react-native package ([2a652eb](https://github.com/penhold3r/latty-ds/commit/2a652eb545e61c13c491300e053113373e7d189e))
- **react:** fix typecheck errors in react-native test files ([917fbe8](https://github.com/penhold3r/latty-ds/commit/917fbe84bdfd404027ffbb1711cf1bb9f15e34c9))
- **react:** implement table sort data ordering ([00e0140](https://github.com/penhold3r/latty-ds/commit/00e0140b6fb00726c878a600b3b46213170fee9f))
- **react:** match RN Checkbox checked state to web style ([67438b3](https://github.com/penhold3r/latty-ds/commit/67438b35cdfc763597dafe2b1ead1e4e708175ac))
- **react:** match RN Checkbox visual style to web ([2927f3a](https://github.com/penhold3r/latty-ds/commit/2927f3a6d76d52af0c10eb5e898207b7f8f262c7))
- **react:** match RN Radio checked state to web style ([4199d42](https://github.com/penhold3r/latty-ds/commit/4199d429ea88a1a68477800672b49c56c0f38626))
- **react:** rewrite RN Accordion animation to fix rapid toggle bug ([c684a88](https://github.com/penhold3r/latty-ds/commit/c684a8811bdf428a9b0da978f039c1110e6d14ac))
- **react:** rewrite RN Accordion with animated height and press feedback ([84977cb](https://github.com/penhold3r/latty-ds/commit/84977cbb605661b5d0d77ee63a3b7089d81c8915))
- **react:** update RN tests to match current component implementations ([3cf214b](https://github.com/penhold3r/latty-ds/commit/3cf214baf7916d8dbbac5833da2495f9e909294b))
- **react:** use ComponentRef for Textfield inputRef instead of any ([37d1425](https://github.com/penhold3r/latty-ds/commit/37d1425c079bc064a39804c992e028c364618437))
- **react:** use Latty icons for table sort indicators ([8ea6230](https://github.com/penhold3r/latty-ds/commit/8ea6230ffd4d0a4377a102c5ad97736439c1daf4))
- **react:** use tokens.config.json for base color config in RN resolve ([c8f9baf](https://github.com/penhold3r/latty-ds/commit/c8f9baf7ae558c30be8cb898af1d07ab3fe1fd8a))
- **react:** use white checkmark color matching web checkbox ([4a1e543](https://github.com/penhold3r/latty-ds/commit/4a1e54397910e40a8fb862f316bb6128f3e9e206))
- **react:** visual and behavioral audit fixes for 13 RN components ([73c930d](https://github.com/penhold3r/latty-ds/commit/73c930d0dffa37fdd4a97d22eedc04f578809fc2))

### Features

- **react:** add AccordionGroup, AvatarGroup, LtImage, SnackbarGroup ([e39424b](https://github.com/penhold3r/latty-ds/commit/e39424b34ce142d50aef768d756b9d6dbdb26eae))
- **react:** add Alert, Chip, and Avatar components ([ea5a617](https://github.com/penhold3r/latty-ds/commit/ea5a617414d26bdc5c1000cb7fe00ed753136426))
- **react:** add AppBar and Drawer components ([daa80c6](https://github.com/penhold3r/latty-ds/commit/daa80c64e7819b7f8e498b09fd879e7a9f64bb35))
- **react:** add Calendar and DatePicker components ([d3feb54](https://github.com/penhold3r/latty-ds/commit/d3feb54d4921cc68ac4420badb882b2f60cd12da))
- **react:** add configure() support to @latty-ds/react-native ([fe70929](https://github.com/penhold3r/latty-ds/commit/fe70929680525bb50b148181c50f985eb37b689a))
- **react:** add Dialog, Accordion, Skeleton, Progress, and Slider components ([2d7cd6e](https://github.com/penhold3r/latty-ds/commit/2d7cd6e85731fad5c0d2c15b509ab485c5daffc0))
- **react:** add Dropdown, Tooltip, and Pagination components ([48ec504](https://github.com/penhold3r/latty-ds/commit/48ec504a048b026479e9b26d91ca84a5ac8b6aa2))
- **react:** add first RN components — Text, Button, Icon, Surface, Badge, Divider, Spinner ([3c1437e](https://github.com/penhold3r/latty-ds/commit/3c1437ed7e7f18cfdcb8e32043fb66979df2a776))
- **react:** add Link and Table components for react-native ([a20a292](https://github.com/penhold3r/latty-ds/commit/a20a292cc26d9aacdf6cb9263f9c530919c0fd2b))
- **react:** add List, ListItem, TabGroup, Tab, and Snackbar components ([de41748](https://github.com/penhold3r/latty-ds/commit/de41748675e0f32533c7c3e92905f1a8711899af))
- **react:** add Select and Combobox components for react-native ([4b44308](https://github.com/penhold3r/latty-ds/commit/4b4430832183a2575ce2a604b6193cd148ee7999))
- **react:** add Switch, Checkbox, Radio, and RadioGroup input components ([e0820da](https://github.com/penhold3r/latty-ds/commit/e0820daa975c30d6aca017f3a4625800cc91456b))
- **react:** add Textfield input component with label, helper text, and clearable ([8c5486e](https://github.com/penhold3r/latty-ds/commit/8c5486e0dc69d3e103151b14f9d4801bc716ebec))
- **react:** scaffold @latty-ds/react-native with token bridge and provider ([d14a8aa](https://github.com/penhold3r/latty-ds/commit/d14a8aa2bd7584e0598c2492a20ede2d5eadec46))
