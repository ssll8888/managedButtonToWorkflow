# managedButtonToWorkflow
managedButtonToWorkflow

主要开发语言java，有react经验最好。
不要求日语口语。
但是，要能看懂要件，能看懂代码，能レビュー别人的成果物
下午的面试要求是这样的，我需要怎么准备，レビュー别人的成果物需要注意的是什么，要件需要怎么看
根据你提供的面试要求：
主要开发语言 Java
有 React 经验最好
不要求日语口语
能看懂要件
能看懂代码
能 Review 别人的成果物
这类岗位在日本通常属于SE（系统工程师）/高级开发工程师，面试官更关注你是否具备独立开发和代码审查能力，而不是单纯写代码。
一、如何准备下午的面试
重点准备 3 个方面：
1. Java
面试官很可能会问：
集合
ArrayList
LinkedList
HashMap
ConcurrentHashMap
HashSet
TreeMap
重点：
ArrayList 和 LinkedList 区别
HashMap 底层实现
HashMap 为什么线程不安全
ConcurrentHashMap 如何保证线程安全
例如：
HashMap 在 JDK8 中由数组 + 链表 + 红黑树组成。
当链表长度超过8且数组容量超过64时转换为红黑树，提高查询效率。

Spring Boot
重点：
IOC
AOP
Bean 生命周期
Transaction
常见问题：
@Transactional 什么时候失效？
答案：
同类内部调用
非 public 方法
异常被 catch
数据库
重点：
INNER JOIN
LEFT JOIN
索引
事务
例如：
索引为什么能提高效率？
回答：
因为 B+Tree 可以减少磁盘 IO。

2. React
即使不是重点，也要会讲。
React 生命周期
函数组件：
useEffect
useState
useMemo
useCallback
常问：
useEffect 和 useMemo 的区别
状态管理
如果你之前项目用了 Redux Toolkit：
createSlice
createAsyncThunk
configureStore
这些一定能说出来。
3. 项目经验
准备一个项目讲 5 分钟。
最好按照：

项目背景
例如：
物流管理系统
技术栈
Java
Spring Boot
React
PostgreSQL
AWS
自己负责什么
例如：
负责订单管理模块
负责 API 设计
负责 DB 设计
负责代码 Review
遇到的问题
例如：
大量数据查询性能问题
如何解决：
增加索引
分页查询
优化 SQL
二、什么是 Review 别人的成果物
在日本开发现场：
成果物（成果物）包括：

代码
设计书
API 定义书
测试书
SQL
最常见的是：
Code Review
别人提交：
public List<User> getUsers() {
    return repository.findAll();
}
你需要检查：
1. 命名是否合理
不好：
List<User> list;
好：
List<User> userList;
2. 是否存在 NPE
例如：
user.getAddress().getCity();
需要确认：
user
address
是否可能为空。
3. SQL 是否有性能问题
例如：
for(User u : users){
    repository.findOrderByUserId(u.getId());
}
这属于：
N+1 Query
性能很差。
4. 是否有重复代码
例如：
同样逻辑出现 3 次。

应该抽取：

private validateUser()
5. 是否符合规范
例如：
日志：

System.out.println()
通常应该：
logger.info()
6. 异常处理
例如：
catch(Exception e){
}
空 Catch 是问题。
三、要件（要件定义）怎么看
面试官说：
能看懂要件
其实是在问：
给你一个需求，你能不能自己开发？
例如要件：
用户注册功能

输入：
姓名
邮箱
密码

处理：
邮箱不能重复

输出：
注册成功
你要能分析：
前端
React
页面：

注册页面
字段：
name
email
password
后端
API：
POST /users
数据库
user
表：
id
name
email
password
校验
邮箱格式
密码长度
邮箱唯一
异常处理
邮箱已存在
这就是日本现场经常说的：
要件理解力
四、面试时关于 Review 的回答模板
如果被问：
レビューでは何を確認しますか？
可以回答：
私は主に以下を確認します。

・要件を満たしているか
・命名規則が守られているか
・可読性が高いコードか
・例外処理が適切か
・NPEの可能性がないか
・SQLの性能に問題がないか
・重複コードがないか
・セキュリティ上の問題がないか

また、保守しやすいコードであることも重視しています。
中文意思：
我主要确认：
是否满足需求
是否遵守命名规范
是否易读
异常处理是否正确
是否存在 NPE
SQL 性能是否有问题
是否有重复代码
是否存在安全问题
同时也重视代码的可维护性。
如果这是一个日本派遣或驻场项目面试，我判断他们下午最有可能问的是：
Java 集合（HashMap、ArrayList）
Spring Boot（IOC、事务）
React Hooks
让你看一段代码，说说 Review 点
给一个简单要件，让你设计 API 和 DB
把这 5 个部分准备好，基本能覆盖 80% 以上的问题。
