/* ============================================================
   作品数据
   加作品 = 往数组里加一个对象
   字段说明：
     id      唯一英文标识，用于 work.html?id=xxx，不能重复、不能有空格
     title   标题
     summary 一句话简介（显示在卡片和详情页顶部）
     cover   封面图路径
     tags    标签数组
     year    年份
     blocks  详情页内容，按顺序渲染，支持 5 种类型：
       { type:"text",  content:"支持 <b>HTML</b>" }
       { type:"image", src:"...", caption:"图注" }
       { type:"gallery", items:[{src,caption}, ...] }        ← 图片集
       { type:"video", src:"...mp4", poster:"...jpg", caption:"..." }
       { type:"embed", src:"https://player.bilibili.com/...", caption:"..." }
       { type:"files", title:"附件", items:[{name,url,meta}] } ← 文件夹
   ============================================================ */
window.WORKS = [

    {
    id: "2d-game",
    title: "2D 横版小游戏《小狐狸历险记》",
    summary: "用 Unity 独立完成的 2D 平台跳跃游戏，包含 3 个关卡。",
    cover: "images/works/unity2Dgame/04.png",
    tags: ["Unity", "C#", "游戏设计"],
    year: "2026",
    blocks: [
      {
        type: "text",
        content: "这是我用 Unity 做的第一个 2D 游戏。玩家控制角色在平台上跳跃、躲避障碍，收集道具，打怪通关。项目从策划、美术到代码全部由我一人完成，历时约两个星期。"
      },
      {
        type: "text",
        content: "核心实现包括角色控制器（物理移动）、Tilemap 关卡搭建、敌人 AI 巡逻逻辑、以及基于 ScriptableObject 的道具系统。"
      },
      {
        type: "image",
        src: "images/works/unity2Dgame/01.png",
        caption: "主界面"
      },
      {
        type: "gallery",
        items: [
          { src: "images/works/unity2Dgame/02.png", caption: "变身小猪" },
          { src: "images/works/unity2Dgame/03.png", caption: "变身老鹰" },
          { src: "images/works/unity2Dgame/04.png", caption: "打怪" },
          { src: "images/works/unity2Dgame/05.png", caption: "跳跃" },
          { src: "images/works/unity2Dgame/06.png", caption: "跳跃" }
        ]
      },
    
    ]
  },

    {
    id: "unity3d-game",
    title: "Unity 3D 小游戏《nightmare》",
    summary: "独立完成的 3D 动作小游戏，含完整流程、操作与特效演示。",
    cover: "images/works/nightmare/1.png",
    tags: ["Unity", "C#", "3D"],
    year: "2026",
    blocks: [
      {
        type: "text",
        content: "独立使用 Unity 完成的 3D 第三人称动作躲避 + 第一人称射击 Boss 战原型，包含两关完整流程、四象限速度机制、随机范围伤害、Boss 多阶段 AI、对话/UI/音效/打击反馈系统。"
      },
      {
        type: "text",
        content: "技术栈： Unity、C#、CharacterController、Input System、Animator、UGUI、TextMeshPro、LineRenderer、Particle System、AudioSource、Editor 排障。"
      },

      {
        type: "text",
        content: "<b>完整流程演示</b>"
      },
      {
        type: "video",
        src: "images/works/nightmare/1.mp4",
        poster: "images/works/nightmare/begin.jpg",
        caption: "从主菜单到通关的完整流程。玩家在自己的梦境中利用地图速度差、跳跃与 Dash 躲避审判体投放的范围伤害；存活第一关后进入 Boss 战，拾取武器解锁第一人称瞄准射击，在 Boss 半血进入二阶段后应对追踪伤害与地图封锁机制，最终击杀 Boss 醒来。"
      },

      {
        type: "text",
        content: "<b>操作演示</b>"
      },
      {
        type: "video",
        src: "images/works/nightmare/2.mp4",
        poster: "images/works/nightmare/begin.jpg",
        caption: "移动、dash等核心操作基于 CharacterController 实现走、跑、跳、Dash、第一/第三人称视角切换与瞄准移动联动；通过 CollisionFlags.Below 与状态锁修复着地判定与连跳问题，保证单段跳稳定。"
      },

      {
        type: "text",
        content: "<b>反馈</b>"
      },
      {
        type: "gallery",
        items: [
          { src: "images/works/nightmare/1.png", caption: "进入第二关boss下降的反馈" },
          { src: "images/works/nightmare/2.png", caption: "命中boss的反馈" },
          { src: "images/works/nightmare/3.png", caption: "玩家受伤的反馈" }
        ]
      },

      {
        type: "text",
        content: "<b>死亡表现</b>"
      },
      {
        type: "video",
        src: "images/works/nightmare/3.mp4",
        poster: "images/works/nightmare/dead.png",
        caption: "角色死亡演示与结算界面"
      }
    ]
  },

  {
    id: "blender-models",
    title: "Blender 三维模型课程练习",
    summary: "数字媒体技术专业课程作业，一组基础三维模型与渲染练习。",
    cover: "images/works/Blender/01.png",
    tags: ["Blender", "三维建模", "渲染"],
    year: "2025",
    blocks: [
      {
        type: "text",
        content: "这是我在《三维建模技术》课程中完成的一组练习作业，模型以基础几何体建模、简单材质和布光渲染为主，难度不高，但覆盖了从建模到出图的完整流程。"
      },
      {
        type: "text",
        content: "其中一部分是照着参考图搭建；另一部分是我自己设计的场景，从构图、摆件到灯光都自己定。"
      },
      {
        type: "image",
        src: "images/works/Blender/01.png",
        caption: "模型一：灯塔）"
      },
      {
        type: "gallery",
        items: [
          { src: "images/works/Blender/02.png", caption: "模型一 灯塔" },
          { src: "images/works/Blender/03.png", caption: "模型二 地下城" },
          { src: "images/works/Blender/04.png", caption: "模型三 小屋" },
          { src: "images/works/Blender/06.png", caption: "模型四 宝可梦" }
        ]
      },
      {
        type: "video",
        src: "images/works/Blender/05.mp4",
        poster: "images/works/Blender/07.png",
        caption: "简单动画"
      },
      
    ]
  },

    {
    id: "graphics",
    title: "计算机图形学大作业",
    summary: "《计算机图形学》课程期末项目，我主要负责阴影算法的实现。",
    cover: "images/works/graphics/05.png",
    tags: ["计算机图形学", "OpenGL", "阴影"],
    year: "2025",
    blocks: [
      {
        type: "text",
        content: "这是《计算机图形学》课程的期末大作业，小组合作完成一个三维场景渲染程序。整个项目涵盖几何建模、光照模型、纹理贴图等模块，我负责的是阴影部分。"
      },
      {
        type: "text",
        content: "阴影部分我实现的是Shadow Mapping：先从光源视角渲染一张深度图，再在主渲染时把片元坐标转换到光源空间，和深度图比较判断是否被遮挡。"
      },
      {
        type: "image",
        src: "images/works/graphics/04.png",
        caption: "整体渲染效果"
      },
      {
        type: "gallery",
        items: [
          { src: "images/works/graphics/02.png", caption: "纹理效果图" },
          { src: "images/works/graphics/03.png", caption: "纯光照效果图" },
          { src: "images/works/graphics/01.png", caption: "半透明部分" },
          { src: "images/works/graphics/05.png", caption: "离线渲染效果图" }
        ]
      },
      {
        type: "files",
        title: "项目报告",
        items: [
          { name: "实验报告.pdf", url: "images/works/graphics/report.pdf", meta: "PDF" }
        ]
      }
    ]
  },

    {
    id: "last-defense",
    title: "交互动画课程设计 《最后防线》",
    summary: "用 Adobe Animate 制作的小游戏，附完整演示视频。",
    cover: "images/works/An/02.png",
    tags: ["Adobe Animate", "交互动画", "小游戏"],
    year: "2025",
    blocks: [
      {
        type: "text",
        content: "这是《交互动画》课程的设计作业，用 <b>Adobe Animate</b> 做的一款小游戏，名字叫《最后防线》。"
      },
      {
        type: "text",
        content: "玩法类似于植物大战僵尸。"
      },
      {
        type: "text",
        content: "制作上主要用了 An 的时间轴动画、ActionScript 脚本交互，以及帧标签控制游戏状态（开始 / 进行 / 结束）。"
      },
      {
        type: "video",
        src: "images/works/An/01.mp4",
        poster: "images/works/An/02.png",
        caption: "游戏演示视频"
      }
    ]
  }

  /* ↓↓↓ 加新作品就复制上面一整块，改 id、标题、路径 ↓↓↓ */

];