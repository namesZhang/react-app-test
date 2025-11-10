// tab切换组件
import { useState, useEffect, use } from "react";
import style from  '../style/changeTable.module.css'

function ChangeTab () {
  console.log('render');
  
  const [goodsData,setGoodsData] = useState([
    { goodsName: '苹果电脑', goodsPrice: '4000元' },
    { goodsName: '华为手机', goodsPrice: '14000元' },
    { goodsName: '三星平板', goodsPrice: '200元' },
    { goodsName: 'OPPO手机', goodsPrice: '4000元' }
  ])

  const [count,setCount] = useState([
    { goodsName: '苹果电脑', goodsCount: '1000台' },
    { goodsName: '华为手机', goodsCount: '14000台' },
    { goodsName: '三星平板', goodsCount: '200台' },
    { goodsName: 'OPPO手机', goodsCount: '400台' }
  ])

  const [showTab,setShowaTab] = useState(0)

  // 显示商品列表
  function showGoodsContent() {
    const goodsConten = <div>
      {
        goodsData.map(item => {
          return (
            <div key={item.goodsName}><p>{item.goodsName}-{item.goodsPrice}</p></div>
          )
        })
      }
    </div>
    return goodsConten
  }

  useEffect(() => {
    console.log('effect');
    // [] 数组表示监听数据 空数组表示不监听数据，数据变化时，不执行 useEffect 里面的回调
  },[count])

  // 显示库存列表
  function showGoodsCountContent() {
    const goodsCountContent = <div>
      {
        count.map(item => {
          return (
            <div key={item.goodsName}>
              <p>{item.goodsName}-{item.goodsCount}<span onClick={handleRemoveCount.bind(this,item.goodsName)}>删除</span></p>
            </div>
          )
        })
      }
    </div>
    return goodsCountContent
  }

  // 切换显示内容 和 样式
  function handleChangeTab(val) {
    setShowaTab(val)
   
  }

  // 切换样式
  function changeStyle(val) {
     return showTab == val ? style.tab + ' ' + style["active"] : style.tab
  }

  function initShowContent() {
    return showTab == 0 ? showGoodsContent() : showGoodsCountContent()
  }

  // 删除库存
  function handleRemoveCount(val) {
    let arr = []
    count.forEach(item => {
      if (item.goodsName !== val) {
        arr.push(item)
      }
    })
    setCount([...arr])
  }

  return (
    <div>
      <div className={style["tabHeader"]}>
        <div className={changeStyle(0)} onClick={handleChangeTab.bind(this,0)}>商品</div>
        <div className={changeStyle(1)} onClick={handleChangeTab.bind(this,1)}>库存</div>
      </div>
      <div className="tabContent">{initShowContent()}</div>
    </div>
  )
}

export default ChangeTab