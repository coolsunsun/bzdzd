export const TOPOLOGY_DATA = {
  bazhong: {
    title: '巴中全网潮流图',
    nodes: [
      { id: 'bz500', label: '500kV巴中站', type: '500kV', x: 600, y: 450, switches: [{ id: 'sw-bz500-1', name: '巴中站500kV 1号主变高压侧开关' }, { id: 'sw-bz500-2', name: '巴中站500kV 2号主变高压侧开关' }] },
      { id: 'xw220', label: '220kV兴文站', type: '220kV', x: 600, y: 350, switches: [{ id: 'sw-xw220-1', name: '兴文站220kV 1号主变高压侧开关' }] },
      { id: 'gy220', label: '220kV观音站', type: '220kV', x: 300, y: 250, switches: [{ id: 'sw-gy220-1', name: '观音站220kV 1号主变高压侧开关' }] },
      { id: 'cc220', label: '220kV草池站', type: '220kV', x: 800, y: 250, switches: [{ id: 'sw-cc220-1', name: '草池站220kV 1号主变高压侧开关' }] },
      { id: 'px220', label: '220kV盘兴站', type: '220kV', x: 300, y: 650, switches: [{ id: 'sw-px220-1', name: '盘兴站220kV 1号主变高压侧开关' }] },
      { id: 'cy220', label: '220kV朝阳站', type: '220kV', x: 600, y: 600, switches: [{ id: 'sw-cy220-1', name: '朝阳站220kV 1号主变高压侧开关' }] },
      { id: 'zg220', label: '220kV张公站', type: '220kV', x: 800, y: 650, switches: [{ id: 'sw-zg220-1', name: '张公站220kV 1号主变高压侧开关' }] },
      { id: 'bzrj', label: '220kV壁州燃机厂', type: '220kV', x: 1000, y: 150, switches: [{ id: 'sw-bzrj-1', name: '壁州燃机厂220kV并网开关' }] },
      { id: 'xyfd', label: '220kV新源风电场', type: '220kV', x: 1000, y: 250, switches: [{ id: 'sw-xyfd-1', name: '新源风电场220kV并网开关' }] },
      
      { id: 'zp110', label: '110kV寨坡站', type: '110kV', x: 250, y: 150, switches: [{ id: 'sw-zp110-1', name: '寨坡站110kV 1号主变高压侧开关' }] },
      { id: 'hl110', label: '110kV海螺站', type: '110kV', x: 100, y: 150, switches: [{ id: 'sw-hl110-1', name: '海螺站110kV 1号主变高压侧开关' }] },
      { id: 'nj110', label: '110kV南江站', type: '110kV', x: 500, y: 150, switches: [{ id: 'sw-nj110-1', name: '南江站110kV 1号主变高压侧开关' }] },
      { id: 'jz110', label: '110kV集州站', type: '110kV', x: 450, y: 250, switches: [{ id: 'sw-jz110-1', name: '集州站110kV 1号主变高压侧开关' }] },
      { id: 'sby110', label: '110kV石板垭站', type: '110kV', x: 250, y: 320, switches: [{ id: 'sw-sby110-1', name: '石板垭站110kV 1号主变高压侧开关' }] },
      { id: 'ww110', label: '110kV望王站', type: '110kV', x: 250, y: 400, switches: [{ id: 'sw-ww110-1', name: '望王站110kV 1号主变高压侧开关' }] },
      { id: 'dfs110', label: '110kV大佛寺站', type: '110kV', x: 250, y: 480, switches: [{ id: 'sw-dfs110-1', name: '大佛寺站110kV 1号主变高压侧开关' }] },
      { id: 'yt110', label: '110kV玉堂站', type: '110kV', x: 350, y: 400, switches: [{ id: 'sw-yt110-1', name: '玉堂站110kV 1号主变高压侧开关' }] },
      { id: 'jk110', label: '110kV经开站', type: '110kV', x: 450, y: 480, switches: [{ id: 'sw-jk110-1', name: '经开站110kV 1号主变高压侧开关' }] },
      { id: 'ca110', label: '110kV成澳电厂', type: '110kV', x: 100, y: 550, switches: [{ id: 'sw-ca110-1', name: '成澳电厂110kV并网开关' }] },
      { id: 'ey110', label: '110kV恩阳站', type: '110kV', x: 100, y: 650, switches: [{ id: 'sw-ey110-1', name: '恩阳站110kV 1号主变高压侧开关' }] },
      { id: 'yjb110', label: '110kV杨家坝站', type: '110kV', x: 350, y: 600, switches: [{ id: 'sw-yjb110-1', name: '杨家坝站110kV 1号主变高压侧开关' }] },
      { id: 'cn110', label: '110kV城南站', type: '110kV', x: 350, y: 680, switches: [{ id: 'sw-cn110-1', name: '城南站110kV 1号主变高压侧开关' }] },
      { id: 'ma110', label: '110kV马鞍站', type: '110kV', x: 250, y: 750, switches: [{ id: 'sw-ma110-1', name: '马鞍站110kV 1号主变高压侧开关' }] },
      { id: 'xl110', label: '110kV兴隆站', type: '110kV', x: 250, y: 820, switches: [{ id: 'sw-xl110-1', name: '兴隆站110kV 1号主变高压侧开关' }] },
      { id: 'xj110', label: '110kV谢家站', type: '110kV', x: 700, y: 380, switches: [{ id: 'sw-xj110-1', name: '谢家站110kV 1号主变高压侧开关' }] },
      { id: 'gm110', label: '110kV高明站', type: '110kV', x: 800, y: 380, switches: [{ id: 'sw-gm110-1', name: '高明站110kV 1号主变高压侧开关' }] },
      { id: 'tj110', label: '110kV通江站', type: '110kV', x: 950, y: 320, switches: [{ id: 'sw-tj110-1', name: '通江站110kV 1号主变高压侧开关' }] },
      { id: 'ya110', label: '110kV永安站', type: '110kV', x: 950, y: 250, switches: [{ id: 'sw-ya110-1', name: '永安站110kV 1号主变高压侧开关' }] },
      { id: 'gk110', label: '110kV高坑电厂', type: '110kV', x: 1050, y: 400, switches: [{ id: 'sw-gk110-1', name: '高坑电厂110kV并网开关' }] },
      { id: 'lt110', label: '110kV龙台站', type: '110kV', x: 750, y: 450, switches: [{ id: 'sw-lt110-1', name: '龙台站110kV 1号主变高压侧开关' }] },
      { id: 'tk110', label: '110kV同凯站', type: '110kV', x: 880, y: 450, switches: [{ id: 'sw-tk110-1', name: '同凯站110kV 1号主变高压侧开关' }] },
      { id: 'xyi110', label: '110kV信义站', type: '110kV', x: 750, y: 520, switches: [{ id: 'sw-xyi110-1', name: '信义站110kV 1号主变高压侧开关' }] },
      { id: 'fd110', label: '110kV风电电厂', type: '110kV', x: 950, y: 520, switches: [{ id: 'sw-fd110-1', name: '风电电厂110kV并网开关' }] },
      { id: 'pc110', label: '110kV平昌站', type: '110kV', x: 880, y: 600, switches: [{ id: 'sw-pc110-1', name: '平昌站110kV 1号主变高压侧开关' }] },
      { id: 'fh110', label: '110kV凤凰站', type: '110kV', x: 750, y: 600, switches: [{ id: 'sw-fh110-1', name: '凤凰站110kV 1号主变高压侧开关' }] },
      { id: 'st110', label: '110kV双滩电厂', type: '110kV', x: 950, y: 600, switches: [{ id: 'sw-st110-1', name: '双滩电厂110kV并网开关' }] },
      { id: 'ny110', label: '110kV南垭站', type: '110kV', x: 950, y: 680, switches: [{ id: 'sw-ny110-1', name: '南垭站110kV 1号主变高压侧开关' }] },
      { id: 'sg110', label: '110kV曙光站', type: '110kV', x: 950, y: 750, switches: [{ id: 'sw-sg110-1', name: '曙光站110kV 1号主变高压侧开关' }] },
    ],
    edges: [
      { source: 'bz500', target: 'xw220', value: '67.9', color: '#ff00ff', sourceSwitch: 'sw-line-bz-xw-1', targetSwitch: 'sw-line-bz-xw-2' },
      { source: 'bz500', target: 'px220', value: '46.8', color: '#ff00ff', sourceSwitch: 'sw-line-bz-px-1', targetSwitch: 'sw-line-bz-px-2' },
      { source: 'bz500', target: 'zg220', value: '48.5', color: '#ff00ff', sourceSwitch: 'sw-line-bz-zg-1', targetSwitch: 'sw-line-bz-zg-2' },
      { source: 'bz500', target: 'cy220', value: '0.0', color: '#ff00ff', sourceSwitch: 'sw-line-bz-cy-1', targetSwitch: 'sw-line-bz-cy-2' },
      { source: 'xw220', target: 'cc220', value: '43.2', color: '#ff00ff', sourceSwitch: 'sw-line-xw-cc-1', targetSwitch: 'sw-line-xw-cc-2' },
      { source: 'xw220', target: 'gy220', value: '20.2', color: '#ff00ff', sourceSwitch: 'sw-line-xw-gy-1', targetSwitch: 'sw-line-xw-gy-2' },
      { source: 'cc220', target: 'bzrj', value: '21.6', color: '#ff00ff', sourceSwitch: 'sw-line-cc-bzrj-1', targetSwitch: 'sw-line-cc-bzrj-2' },
      { source: 'cc220', target: 'xyfd', value: '0.3', color: '#ff00ff', sourceSwitch: 'sw-line-cc-xyfd-1', targetSwitch: 'sw-line-cc-xyfd-2' },
      
      { source: 'gy220', target: 'nj110', value: '13.6', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-nj-1', targetSwitch: 'sw-line-gy-nj-2' },
      { source: 'gy220', target: 'jz110', value: '7.8', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-jz-1', targetSwitch: 'sw-line-gy-jz-2' },
      { source: 'gy220', target: 'zp110', value: '3.4', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-zp-1', targetSwitch: 'sw-line-gy-zp-2' },
      { source: 'zp110', target: 'hl110', value: '0.0', color: '#5b9bd5', sourceSwitch: 'sw-line-zp-hl-1', targetSwitch: 'sw-line-zp-hl-2' },
      { source: 'gy220', target: 'sby110', value: '8.0', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-sby-1', targetSwitch: 'sw-line-gy-sby-2' },
      
      { source: 'xw220', target: 'xj110', value: '0.0', color: '#5b9bd5', dashed: true, sourceSwitch: 'sw-line-xw-xj-1', targetSwitch: 'sw-line-xw-xj-2' },
      { source: 'xw220', target: 'jk110', value: '11.8', color: '#5b9bd5', sourceSwitch: 'sw-line-xw-jk-1', targetSwitch: 'sw-line-xw-jk-2' },
      
      { source: 'px220', target: 'ey110', value: '20.0', color: '#5b9bd5', sourceSwitch: 'sw-line-px-ey-1', targetSwitch: 'sw-line-px-ey-2' },
      { source: 'px220', target: 'yjb110', value: '21.8', color: '#5b9bd5', sourceSwitch: 'sw-line-px-yjb-1', targetSwitch: 'sw-line-px-yjb-2' },
      { source: 'px220', target: 'cn110', value: '-0.0', color: '#5b9bd5', sourceSwitch: 'sw-line-px-cn-1', targetSwitch: 'sw-line-px-cn-2' },
      { source: 'px220', target: 'ma110', value: '8.6', color: '#5b9bd5', sourceSwitch: 'sw-line-px-ma-1', targetSwitch: 'sw-line-px-ma-2' },
      { source: 'px220', target: 'xl110', value: '8.8', color: '#5b9bd5', sourceSwitch: 'sw-line-px-xl-1', targetSwitch: 'sw-line-px-xl-2' },
      
      { source: 'zg220', target: 'lt110', value: '38.8', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-lt-1', targetSwitch: 'sw-line-zg-lt-2' },
      { source: 'zg220', target: 'xyi110', value: '44.2', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-xyi-1', targetSwitch: 'sw-line-zg-xyi-2' },
      { source: 'zg220', target: 'fh110', value: '3.6', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-fh-1', targetSwitch: 'sw-line-zg-fh-2' },
      { source: 'zg220', target: 'ny110', value: '7.7', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-ny-1', targetSwitch: 'sw-line-zg-ny-2' },
      
      { source: 'cc220', target: 'gm110', value: '24.7', color: '#5b9bd5', sourceSwitch: 'sw-line-cc-gm-1', targetSwitch: 'sw-line-cc-gm-2' },
      { source: 'cc220', target: 'tj110', value: '48.4', color: '#5b9bd5', sourceSwitch: 'sw-line-cc-tj-1', targetSwitch: 'sw-line-cc-tj-2' },
      { source: 'cc220', target: 'ya110', value: '-26.7', color: '#5b9bd5', sourceSwitch: 'sw-line-cc-ya-1', targetSwitch: 'sw-line-cc-ya-2' },
      
      { source: 'lt110', target: 'tk110', value: '32.7', color: '#5b9bd5', sourceSwitch: 'sw-line-lt-tk-1', targetSwitch: 'sw-line-lt-tk-2' },
      { source: 'xyi110', target: 'pc110', value: '-19.2', color: '#5b9bd5', sourceSwitch: 'sw-line-xyi-pc-1', targetSwitch: 'sw-line-xyi-pc-2' }
    ]
  },
  nanjiang: {
    title: '南江潮流图',
    nodes: [
      { id: 'gy220', label: '220kV观音站', type: '220kV', x: 600, y: 250, switches: [{ id: 'sw-gy220-1', name: '观音站220kV 1号主变高压侧开关' }] },
      { id: 'zp110', label: '110kV寨坡站', type: '110kV', x: 300, y: 400, switches: [{ id: 'sw-zp110-1', name: '寨坡站110kV 1号主变高压侧开关' }] },
      { id: 'nj110', label: '110kV南江站', type: '110kV', x: 500, y: 400, switches: [{ id: 'sw-nj110-1', name: '南江站110kV 1号主变高压侧开关' }] },
      { id: 'jz110', label: '110kV集州站', type: '110kV', x: 700, y: 400, switches: [{ id: 'sw-jz110-1', name: '集州站110kV 1号主变高压侧开关' }] },
      { id: 'sby110', label: '110kV石板垭站', type: '110kV', x: 900, y: 400, switches: [{ id: 'sw-sby110-1', name: '石板垭站110kV 1号主变高压侧开关' }] },
      
      { id: 'th35', label: '35kV桃花站', type: '35kV', x: 200, y: 550, switches: [{ id: 'sw-th35-1', name: '桃花站35kV 1号主变高压侧开关' }] },
      { id: 'dy35', label: '35kV大堰站', type: '35kV', x: 300, y: 550, switches: [{ id: 'sw-dy35-1', name: '大堰站35kV 1号主变高压侧开关' }] },
      { id: 'sy35', label: '35kV沙滩站', type: '35kV', x: 400, y: 550, switches: [{ id: 'sw-sy35-1', name: '沙滩站35kV 1号主变高压侧开关' }] },
      { id: 'gt35', label: '35kV赶场站', type: '35kV', x: 500, y: 550, switches: [{ id: 'sw-gt35-1', name: '赶场站35kV 1号主变高压侧开关' }] },
      { id: 'cg35', label: '35kV城关站', type: '35kV', x: 600, y: 550, switches: [{ id: 'sw-cg35-1', name: '城关站35kV 1号主变高压侧开关' }] },
      { id: 'yb35', label: '35kV杨坝站', type: '35kV', x: 700, y: 550, switches: [{ id: 'sw-yb35-1', name: '杨坝站35kV 1号主变高压侧开关' }] },
      { id: 'ph35', label: '35kV坪河站', type: '35kV', x: 800, y: 550, switches: [{ id: 'sw-ph35-1', name: '坪河站35kV 1号主变高压侧开关' }] },
      { id: 'hj35', label: '35kV侯家站', type: '35kV', x: 900, y: 550, switches: [{ id: 'sw-hj35-1', name: '侯家站35kV 1号主变高压侧开关' }] },
      { id: 'gq35', label: '35kV高桥站', type: '35kV', x: 1000, y: 550, switches: [{ id: 'sw-gq35-1', name: '高桥站35kV 1号主变高压侧开关' }] }
    ],
    edges: [
      { source: 'gy220', target: 'zp110', value: '152', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-zp-1', targetSwitch: 'sw-line-gy-zp-2' },
      { source: 'gy220', target: 'nj110', value: '151', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-nj-1', targetSwitch: 'sw-line-gy-nj-2' },
      { source: 'gy220', target: 'jz110', value: '152', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-jz-1', targetSwitch: 'sw-line-gy-jz-2' },
      { source: 'gy220', target: 'sby110', value: '153', color: '#5b9bd5', sourceSwitch: 'sw-line-gy-sby-1', targetSwitch: 'sw-line-gy-sby-2' },
      
      { source: 'zp110', target: 'th35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-zp-th-1', targetSwitch: 'sw-line-zp-th-2' },
      { source: 'zp110', target: 'dy35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-zp-dy-1', targetSwitch: 'sw-line-zp-dy-2' },
      { source: 'zp110', target: 'sy35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-zp-sy-1', targetSwitch: 'sw-line-zp-sy-2' },
      { source: 'nj110', target: 'gt35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-nj-gt-1', targetSwitch: 'sw-line-nj-gt-2' },
      { source: 'nj110', target: 'cg35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-nj-cg-1', targetSwitch: 'sw-line-nj-cg-2' },
      { source: 'jz110', target: 'yb35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-jz-yb-1', targetSwitch: 'sw-line-jz-yb-2' },
      { source: 'jz110', target: 'ph35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-jz-ph-1', targetSwitch: 'sw-line-jz-ph-2' },
      { source: 'sby110', target: 'hj35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-sby-hj-1', targetSwitch: 'sw-line-sby-hj-2' },
      { source: 'sby110', target: 'gq35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-sby-gq-1', targetSwitch: 'sw-line-sby-gq-2' }
    ]
  },
  pingchang: {
    title: '平昌潮流图',
    nodes: [
      { id: 'bz500', label: '500kV巴中站', type: '500kV', x: 200, y: 300, switches: [{ id: 'sw-bz500-1', name: '巴中站500kV 1号主变高压侧开关' }] },
      { id: 'zg220', label: '220kV张公站', type: '220kV', x: 500, y: 300, switches: [{ id: 'sw-zg220-1', name: '张公站220kV 1号主变高压侧开关' }] },
      { id: 'lt110', label: '110kV龙台站', type: '110kV', x: 500, y: 150, switches: [{ id: 'sw-lt110-1', name: '龙台站110kV 1号主变高压侧开关' }] },
      { id: 'xy110', label: '110kV信义站', type: '110kV', x: 300, y: 500, switches: [{ id: 'sw-xy110-1', name: '信义站110kV 1号主变高压侧开关' }] },
      { id: 'nq110', label: '110kV南垭站', type: '110kV', x: 500, y: 650, switches: [{ id: 'sw-nq110-1', name: '南垭站110kV 1号主变高压侧开关' }] },
      { id: 'fh110', label: '110kV凤凰站', type: '110kV', x: 700, y: 300, switches: [{ id: 'sw-fh110-1', name: '凤凰站110kV 1号主变高压侧开关' }] },
      { id: 'pc110', label: '110kV平昌站', type: '110kV', x: 700, y: 500, switches: [{ id: 'sw-pc110-1', name: '平昌站110kV 1号主变高压侧开关' }] },
      
      { id: 'xs35', label: '35kV响滩站', type: '35kV', x: 300, y: 650, switches: [{ id: 'sw-xs35-1', name: '响滩站35kV 1号主变高压侧开关' }] },
      { id: 'sl35', label: '35kV石龙站', type: '35kV', x: 700, y: 150, switches: [{ id: 'sw-sl35-1', name: '石龙站35kV 1号主变高压侧开关' }] },
      { id: 'lp35', label: '35kV灵坪站', type: '35kV', x: 900, y: 500, switches: [{ id: 'sw-lp35-1', name: '灵坪站35kV 1号主变高压侧开关' }] }
    ],
    edges: [
      { source: 'bz500', target: 'zg220', value: '263', color: '#ff00ff', sourceSwitch: 'sw-line-bz-zg-1', targetSwitch: 'sw-line-bz-zg-2' },
      { source: 'zg220', target: 'lt110', value: '155', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-lt-1', targetSwitch: 'sw-line-zg-lt-2' },
      { source: 'zg220', target: 'xy110', value: '151', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-xy-1', targetSwitch: 'sw-line-zg-xy-2' },
      { source: 'zg220', target: 'nq110', value: '153', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-nq-1', targetSwitch: 'sw-line-zg-nq-2' },
      { source: 'zg220', target: 'fh110', value: '168', color: '#5b9bd5', sourceSwitch: 'sw-line-zg-fh-1', targetSwitch: 'sw-line-zg-fh-2' },
      { source: 'fh110', target: 'pc110', value: '153', color: '#5b9bd5', sourceSwitch: 'sw-line-fh-pc-1', targetSwitch: 'sw-line-fh-pc-2' },
      
      { source: 'xy110', target: 'xs35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-xy-xs-1', targetSwitch: 'sw-line-xy-xs-2' },
      { source: 'fh110', target: 'sl35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-fh-sl-1', targetSwitch: 'sw-line-fh-sl-2' },
      { source: 'pc110', target: 'lp35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-pc-lp-1', targetSwitch: 'sw-line-pc-lp-2' }
    ]
  },
  tongjiang: {
    title: '通江潮流图',
    nodes: [
      { id: 'cc220', label: '220kV草池站', type: '220kV', x: 600, y: 200, switches: [{ id: 'sw-cc220-1', name: '草池站220kV 1号主变高压侧开关' }] },
      { id: 'bq110', label: '110kV板桥站', type: '110kV', x: 300, y: 350, switches: [{ id: 'sw-bq110-1', name: '板桥站110kV 1号主变高压侧开关' }] },
      { id: 'ya110', label: '110kV永安站', type: '110kV', x: 500, y: 350, switches: [{ id: 'sw-ya110-1', name: '永安站110kV 1号主变高压侧开关' }] },
      { id: 'tj110', label: '110kV通江站', type: '110kV', x: 700, y: 350, switches: [{ id: 'sw-tj110-1', name: '通江站110kV 1号主变高压侧开关' }] },
      { id: 'gm110', label: '110kV高明站', type: '110kV', x: 900, y: 350, switches: [{ id: 'sw-gm110-1', name: '高明站110kV 1号主变高压侧开关' }] },
      
      { id: 'tj35_1', label: '35kV铁溪站', type: '35kV', x: 500, y: 550, switches: [{ id: 'sw-tj35_1-1', name: '铁溪站35kV 1号主变高压侧开关' }] },
      { id: 'tj35_2', label: '35kV沙溪站', type: '35kV', x: 400, y: 550, switches: [{ id: 'sw-tj35_2-1', name: '沙溪站35kV 1号主变高压侧开关' }] },
      { id: 'tj35_3', label: '35kV诺水河站', type: '35kV', x: 200, y: 350, switches: [{ id: 'sw-tj35_3-1', name: '诺水河站35kV 1号主变高压侧开关' }] },
      { id: 'tj35_4', label: '35kV广纳站', type: '35kV', x: 900, y: 550, switches: [{ id: 'sw-tj35_4-1', name: '广纳站35kV 1号主变高压侧开关' }] },
      { id: 'tj35_5', label: '35kV至诚站', type: '35kV', x: 700, y: 650, switches: [{ id: 'sw-tj35_5-1', name: '至诚站35kV 1号主变高压侧开关' }] }
    ],
    edges: [
      { source: 'cc220', target: 'bq110', value: '168', color: '#5b9bd5', sourceSwitch: 'sw-line-cc-bq-1', targetSwitch: 'sw-line-cc-bq-2' },
      { source: 'cc220', target: 'ya110', value: '165', color: '#5b9bd5', sourceSwitch: 'sw-line-cc-ya-1', targetSwitch: 'sw-line-cc-ya-2' },
      { source: 'cc220', target: 'tj110', value: '152', color: '#5b9bd5', sourceSwitch: 'sw-line-cc-tj-1', targetSwitch: 'sw-line-cc-tj-2' },
      { source: 'cc220', target: 'gm110', value: '151', color: '#5b9bd5', sourceSwitch: 'sw-line-cc-gm-1', targetSwitch: 'sw-line-cc-gm-2' },
      
      { source: 'bq110', target: 'tj35_3', value: '', color: '#ffff00', sourceSwitch: 'sw-line-bq-tj3-1', targetSwitch: 'sw-line-bq-tj3-2' },
      { source: 'ya110', target: 'tj35_1', value: '', color: '#ffff00', sourceSwitch: 'sw-line-ya-tj1-1', targetSwitch: 'sw-line-ya-tj1-2' },
      { source: 'ya110', target: 'tj35_2', value: '', color: '#ffff00', sourceSwitch: 'sw-line-ya-tj2-1', targetSwitch: 'sw-line-ya-tj2-2' },
      { source: 'gm110', target: 'tj35_4', value: '', color: '#ffff00', sourceSwitch: 'sw-line-gm-tj4-1', targetSwitch: 'sw-line-gm-tj4-2' },
      { source: 'tj110', target: 'tj35_5', value: '', color: '#ffff00', sourceSwitch: 'sw-line-tj-tj5-1', targetSwitch: 'sw-line-tj-tj5-2' }
    ]
  },
  bazhou_enyang: {
    title: '巴州/恩阳潮流图',
    nodes: [
      { id: 'cy220', label: '220kV朝阳站', type: '220kV', x: 150, y: 200, switches: [{ id: 'sw-cy220-1', name: '朝阳站220kV 1号主变高压侧开关' }] },
      { id: 'px220', label: '220kV盘兴站', type: '220kV', x: 400, y: 200, switches: [{ id: 'sw-px220-1', name: '盘兴站220kV 1号主变高压侧开关' }] },
      { id: 'xw220', label: '220kV兴文站', type: '220kV', x: 800, y: 200, switches: [{ id: 'sw-xw220-1', name: '兴文站220kV 1号主变高压侧开关' }] },
      
      { id: 'ey110', label: '110kV恩阳站', type: '110kV', x: 250, y: 400, switches: [{ id: 'sw-ey110-1', name: '恩阳站110kV 1号主变高压侧开关' }] },
      { id: 'ma110', label: '110kV马鞍站', type: '110kV', x: 400, y: 400, switches: [{ id: 'sw-ma110-1', name: '马鞍站110kV 1号主变高压侧开关' }] },
      { id: 'cn110', label: '110kV城南站', type: '110kV', x: 550, y: 400, switches: [{ id: 'sw-cn110-1', name: '城南站110kV 1号主变高压侧开关' }] },
      { id: 'dfs110', label: '110kV大佛寺站', type: '110kV', x: 700, y: 400, switches: [{ id: 'sw-dfs110-1', name: '大佛寺站110kV 1号主变高压侧开关' }] },
      { id: 'ww110', label: '110kV望王站', type: '110kV', x: 850, y: 400, switches: [{ id: 'sw-ww110-1', name: '望王站110kV 1号主变高压侧开关' }] },
      { id: 'xj110', label: '110kV谢家站', type: '110kV', x: 1000, y: 400, switches: [{ id: 'sw-xj110-1', name: '谢家站110kV 1号主变高压侧开关' }] },
      
      { id: 'yq35', label: '35kV渔溪站', type: '35kV', x: 250, y: 600, switches: [{ id: 'sw-yq35-1', name: '渔溪站35kV 1号主变高压侧开关' }] },
      { id: 'cz35', label: '35kV茶坝站', type: '35kV', x: 400, y: 600, switches: [{ id: 'sw-cz35-1', name: '茶坝站35kV 1号主变高压侧开关' }] },
      { id: 'pg35', label: '35kV平梁站', type: '35kV', x: 700, y: 600, switches: [{ id: 'sw-pg35-1', name: '平梁站35kV 1号主变高压侧开关' }] },
      { id: 'hl35', label: '35kV化成站', type: '35kV', x: 1000, y: 600, switches: [{ id: 'sw-hl35-1', name: '化成站35kV 1号主变高压侧开关' }] }
    ],
    edges: [
      { source: 'px220', target: 'cy220', value: '270', color: '#ff00ff', sourceSwitch: 'sw-line-px-cy-1', targetSwitch: 'sw-line-px-cy-2' },
      { source: 'px220', target: 'xw220', value: '161', color: '#ff00ff', sourceSwitch: 'sw-line-px-xw-1', targetSwitch: 'sw-line-px-xw-2' },
      
      { source: 'px220', target: 'ey110', value: '151', color: '#5b9bd5', sourceSwitch: 'sw-line-px-ey-1', targetSwitch: 'sw-line-px-ey-2' },
      { source: 'px220', target: 'ma110', value: '152', color: '#5b9bd5', sourceSwitch: 'sw-line-px-ma-1', targetSwitch: 'sw-line-px-ma-2' },
      { source: 'px220', target: 'cn110', value: '154', color: '#5b9bd5', sourceSwitch: 'sw-line-px-cn-1', targetSwitch: 'sw-line-px-cn-2' },
      { source: 'xw220', target: 'dfs110', value: '153', color: '#5b9bd5', sourceSwitch: 'sw-line-xw-dfs-1', targetSwitch: 'sw-line-xw-dfs-2' },
      { source: 'xw220', target: 'ww110', value: '151', color: '#5b9bd5', sourceSwitch: 'sw-line-xw-ww-1', targetSwitch: 'sw-line-xw-ww-2' },
      { source: 'xw220', target: 'xj110', value: '152', color: '#5b9bd5', sourceSwitch: 'sw-line-xw-xj-1', targetSwitch: 'sw-line-xw-xj-2' },
      
      { source: 'ey110', target: 'yq35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-ey-yq-1', targetSwitch: 'sw-line-ey-yq-2' },
      { source: 'ma110', target: 'cz35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-ma-cz-1', targetSwitch: 'sw-line-ma-cz-2' },
      { source: 'dfs110', target: 'pg35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-dfs-pg-1', targetSwitch: 'sw-line-dfs-pg-2' },
      { source: 'xj110', target: 'hl35', value: '', color: '#ffff00', sourceSwitch: 'sw-line-xj-hl-1', targetSwitch: 'sw-line-xj-hl-2' }
    ]
  },
  bz500_station: {
    title: '500kV巴中站内部接线图',
    nodes: [
      { id: 'bus-500-1', label: '500kV I母', type: 'busbar', x: 600, y: 100, width: 800, color: '#ff0000' },
      { id: 'bus-500-2', label: '500kV II母', type: 'busbar', x: 600, y: 160, width: 800, color: '#ff0000' },
      { id: 'bus-220-1', label: '220kV I母', type: 'busbar', x: 600, y: 600, width: 800, color: '#ff00ff' },
      { id: 'bus-220-2', label: '220kV II母', type: 'busbar', x: 600, y: 660, width: 800, color: '#ff00ff' },

      { id: 'tf-1', label: '1号主变', type: 'transformer', x: 400, y: 380 },
      { id: 'sw-bz500-1', label: '1号主变500kV侧开关', type: 'breaker', x: 400, y: 260, color: '#ff0000' },
      { id: 'sw-bz220-1', label: '1号主变220kV侧开关', type: 'breaker', x: 400, y: 500, color: '#ff00ff' },

      { id: 'tf-2', label: '2号主变', type: 'transformer', x: 800, y: 380 },
      { id: 'sw-bz500-2', label: '2号主变500kV侧开关', type: 'breaker', x: 800, y: 260, color: '#ff0000' },
      { id: 'sw-bz220-2', label: '2号主变220kV侧开关', type: 'breaker', x: 800, y: 500, color: '#ff00ff' },

      // 进出线 500kV
      { id: 'sw-line-bz-xw-1', label: '巴兴线500kV侧开关', type: 'breaker', x: 300, y: 50, color: '#ff0000' },
      { id: 'port-bz-xw-1', label: '至兴文站', type: 'text', x: 300, y: 20 },
    ],
    edges: [
      { source: 'bus-500-1', target: 'sw-bz500-1', color: '#ff0000' },
      { source: 'sw-bz500-1', target: 'tf-1', color: '#ff0000' },
      { source: 'tf-1', target: 'sw-bz220-1', color: '#ff00ff' },
      { source: 'sw-bz220-1', target: 'bus-220-1', color: '#ff00ff' },

      { source: 'bus-500-2', target: 'sw-bz500-2', color: '#ff0000' },
      { source: 'sw-bz500-2', target: 'tf-2', color: '#ff0000' },
      { source: 'tf-2', target: 'sw-bz220-2', color: '#ff00ff' },
      { source: 'sw-bz220-2', target: 'bus-220-2', color: '#ff00ff' },

      { source: 'port-bz-xw-1', target: 'sw-line-bz-xw-1', color: '#ff0000' },
      { source: 'sw-line-bz-xw-1', target: 'bus-500-1', color: '#ff0000' }
    ]
  },
  xw220_station: {
    title: '220kV兴文站内部接线图',
    nodes: [
      // SCADA 左侧信息面板
      { id: 'panel', type: 'scada_panel', x: 20, y: 20, label: '220kV兴文变电站' },

      // 母线
      { id: 'bus-220-1', label: '220kVII母线', type: 'busbar', x: 600, y: 300, width: 800, color: '#ff00ff' },
      { id: 'bus-220-2', label: '220kVIII母线', type: 'busbar', x: 600, y: 360, width: 800, color: '#ff00ff' },

      // 进出线 (顶部)
      // 巴文二线 (至 I母)
      { id: 'line-bw2', label: '巴文二线', type: 'feeder', x: 300, y: 120, telemetry: { p: '81.32', q: '-37.33', i: '221.00', u: '213' } },
      { id: 'sw-263', label: '263', type: 'breaker', x: 300, y: 220, color: '#ff00ff' },
      { id: 'ds-2631', label: '2631', type: 'disconnector', x: 300, y: 260, color: '#ff00ff' },

      // 巴文一线 (至 II母)
      { id: 'line-bw1', label: '巴文一线', type: 'feeder', x: 450, y: 120, telemetry: { p: '56.17', q: '-12.89', i: '142.75', u: '212' } },
      { id: 'sw-262', label: '262', type: 'breaker', x: 450, y: 220, color: '#ff00ff' },
      { id: 'ds-2622', label: '2622', type: 'disconnector', x: 450, y: 330, color: '#ff00ff' },

      // 文草二线 (至 I母)
      { id: 'line-wc2', label: '文草二线', type: 'feeder', x: 600, y: 120, telemetry: { p: '0.00', q: '-30.64', i: '75.83', u: '0' } },
      { id: 'sw-265', label: '265', type: 'breaker', x: 600, y: 220, color: '#ff00ff' },
      { id: 'ds-2651', label: '2651', type: 'disconnector', x: 600, y: 260, color: '#ff00ff' },

      // 文草一线 (至 II母)
      { id: 'line-wc1', label: '文草一线', type: 'feeder', x: 750, y: 120, telemetry: { p: '8.69', q: '-16.34', i: '45.83', u: '0' } },
      { id: 'sw-264', label: '264', type: 'breaker', x: 750, y: 220, color: '#ff00ff' },
      { id: 'ds-2642', label: '2642', type: 'disconnector', x: 750, y: 330, color: '#ff00ff' },

      // 母联
      { id: 'ds-2121', label: '2121', type: 'disconnector', x: 900, y: 315, color: '#ff00ff' },
      { id: 'sw-212', label: '212', type: 'breaker', x: 900, y: 330, color: '#ff00ff' },
      { id: 'ds-2122', label: '2122', type: 'disconnector', x: 900, y: 345, color: '#ff00ff' },

      // 主变 (底部)
      // 1号主变 (至 I母)
      { id: 'ds-2011', label: '2011', type: 'disconnector', x: 400, y: 340, color: '#ff00ff' },
      { id: 'sw-201', label: '201', type: 'breaker', x: 400, y: 400, color: '#ff00ff' },
      { id: 'tf-1', label: '1号主变', type: 'transformer', x: 400, y: 480, data: { capacity: '240MW', tap: '5', temp1: '45.2', temp2: '46.1' } },

      // 2号主变 (至 II母)
      { id: 'ds-2022', label: '2022', type: 'disconnector', x: 700, y: 390, color: '#ff00ff' },
      { id: 'sw-202', label: '202', type: 'breaker', x: 700, y: 430, color: '#ff00ff' },
      { id: 'tf-2', label: '2号主变', type: 'transformer', x: 700, y: 510, data: { capacity: '240MW', tap: '5', temp1: '44.8', temp2: '45.5' } }
    ],
    edges: [
      { source: 'line-bw2', target: 'sw-263', color: '#ff00ff' },
      { source: 'sw-263', target: 'ds-2631', color: '#ff00ff' },
      { source: 'ds-2631', target: 'bus-220-1', color: '#ff00ff' },

      { source: 'line-bw1', target: 'sw-262', color: '#ff00ff' },
      { source: 'sw-262', target: 'ds-2622', color: '#ff00ff' },
      { source: 'ds-2622', target: 'bus-220-2', color: '#ff00ff' },

      { source: 'line-wc2', target: 'sw-265', color: '#ff00ff' },
      { source: 'sw-265', target: 'ds-2651', color: '#ff00ff' },
      { source: 'ds-2651', target: 'bus-220-1', color: '#ff00ff' },

      { source: 'line-wc1', target: 'sw-264', color: '#ff00ff' },
      { source: 'sw-264', target: 'ds-2642', color: '#ff00ff' },
      { source: 'ds-2642', target: 'bus-220-2', color: '#ff00ff' },

      { source: 'bus-220-1', target: 'ds-2121', color: '#ff00ff' },
      { source: 'ds-2121', target: 'sw-212', color: '#ff00ff' },
      { source: 'sw-212', target: 'ds-2122', color: '#ff00ff' },
      { source: 'ds-2122', target: 'bus-220-2', color: '#ff00ff' },

      { source: 'bus-220-1', target: 'ds-2011', color: '#ff00ff' },
      { source: 'ds-2011', target: 'sw-201', color: '#ff00ff' },
      { source: 'sw-201', target: 'tf-1', color: '#ff00ff' },

      { source: 'bus-220-2', target: 'ds-2022', color: '#ff00ff' },
      { source: 'ds-2022', target: 'sw-202', color: '#ff00ff' },
      { source: 'sw-202', target: 'tf-2', color: '#ff00ff' }
    ]
  }
};
