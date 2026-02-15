import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { PageContainer, ProCard, ProTable } from '@ant-design/pro-components';
import type { ProColumns } from '@ant-design/pro-components';
import { Button, Drawer, Input, Popconfirm, Segmented, Select, Space, Tag, Typography, message } from 'antd';
import React, { useEffect, useMemo, useState } from 'react';
import {
  createResource,
  deleteResource,
  listResource,
  updateResource,
} from '@/services/backend';

type ResourceMeta = {
  key: string;
  label: string;
  path: string;
  category: string;
  description: string;
  previewFields: string[];
  template: Record<string, any>;
};

const RESOURCE_METAS: ResourceMeta[] = [
  { key: 'users', label: '用户', path: 'users', category: '基础管理', description: '平台用户与角色', previewFields: ['username', 'displayName', 'role', 'status'], template: { username: 'student_new', phoneNum: '13600000008', displayName: '新用户', role: 'student', status: 'active' } },
  { key: 'banners', label: '轮播图', path: 'banners', category: '基础管理', description: '首页与模块轮播图', previewFields: ['title', 'scene', 'linkUrl'], template: { title: '活动Banner', imageUrl: 'https://example.com/banner.jpg', linkUrl: '/pages/activity', scene: 'eco' } },
  { key: 'articles', label: '资讯', path: 'articles', category: '基础管理', description: '资讯流内容', previewFields: ['title', 'source', 'scene', 'publishedAt'], template: { title: '新资讯', summary: '资讯摘要', source: '平台编辑', scene: 'community', publishedAt: '2026-02-13' } },

  { key: 'garbage-items', label: '垃圾分类词库', path: 'garbage-items', category: '环保模块', description: '垃圾分类检索数据', previewFields: ['name', 'category', 'suggestion'], template: { name: 'apple core', category: 'kitchen', suggestion: '可厨余处理', details: '苹果核属于厨余垃圾' } },
  { key: 'garbage-search-histories', label: '垃圾检索历史', path: 'garbage-search-histories', category: '环保模块', description: '用户查询历史记录', previewFields: ['userId', 'keyword', 'resultName', 'category'], template: { keyword: 'battery', resultName: 'battery', category: 'hazardous' } },
  { key: 'eco-checkins', label: '环保打卡', path: 'eco-checkins', category: '环保模块', description: '打卡与积分', previewFields: ['userId', 'date', 'action', 'points'], template: { date: '2026-02-13', action: 'bike-commute', points: 10, note: '绿色通勤' } },
  { key: 'quiz-questions', label: '环保问答题库', path: 'quiz-questions', category: '环保模块', description: '知识问答题目', previewFields: ['question', 'answer'], template: { question: '废电池属于哪类垃圾？', options: ['recyclable', 'hazardous', 'kitchen', 'other'], answer: 'hazardous', explanation: '含重金属，应有害回收' } },
  { key: 'quiz-attempts', label: '问答记录', path: 'quiz-attempts', category: '环保模块', description: '用户答题结果', previewFields: ['userId', 'score', 'correctCount', 'totalQuestions'], template: { answers: [{ questionId: 'qq_1', answer: 'hazardous' }] } },
  { key: 'environment-metrics', label: '环境监测', path: 'environment-metrics', category: '环保模块', description: 'AQI 与空气质量', previewFields: ['city', 'aqi', 'pm25', 'qualityLevel'], template: { city: 'Guangzhou', aqi: 72, pm25: 36, qualityLevel: 'good', observedAt: new Date().toISOString() } },

  { key: 'property-tickets', label: '物业工单', path: 'property-tickets', category: '社区模块', description: '报修/投诉/服务工单', previewFields: ['title', 'category', 'status', 'priority'], template: { title: '楼道灯不亮', description: '3栋2层楼道灯损坏', category: 'maintenance', status: 'open', priority: 'medium' } },
  { key: 'community-activities', label: '社区活动', path: 'community-activities', category: '社区模块', description: '活动发布与报名', previewFields: ['title', 'location', 'startAt', 'status'], template: { title: '周末义诊', location: '社区服务中心', startAt: new Date().toISOString(), capacity: 80, status: 'published' } },
  { key: 'activity-enrollments', label: '活动报名', path: 'activity-enrollments', category: '社区模块', description: '活动报名记录', previewFields: ['activityId', 'userId', 'status'], template: { activityId: 'ca_1' } },
  { key: 'neighbor-posts', label: '邻里动态', path: 'neighbor-posts', category: '社区模块', description: '邻里社交发帖', previewFields: ['title', 'userId', 'likes'], template: { title: '求推荐保洁阿姨', content: '有靠谱推荐吗？', tags: ['service'], likes: 0 } },
  { key: 'post-comments', label: '动态评论', path: 'post-comments', category: '社区模块', description: '帖子评论', previewFields: ['postId', 'userId', 'content'], template: { postId: 'np_1', content: '可以联系物业服务中心' } },

  { key: 'parking-slots', label: '共享车位', path: 'parking-slots', category: '共享模块', description: '社区车位供给', previewFields: ['code', 'location', 'pricePerHour', 'status'], template: { code: 'A-209', location: 'B2 区', pricePerHour: 8, status: 'available' } },
  { key: 'parking-reservations', label: '车位预订', path: 'parking-reservations', category: '共享模块', description: '车位预订记录', previewFields: ['slotId', 'userId', 'startAt', 'status'], template: { slotId: 'ps_1', startAt: new Date().toISOString(), endAt: new Date(Date.now() + 2 * 3600 * 1000).toISOString(), status: 'reserved' } },
  { key: 'shared-items', label: '共享物品', path: 'shared-items', category: '共享模块', description: '可借用物品', previewFields: ['name', 'category', 'deposit', 'status'], template: { name: '电钻', category: 'tool', deposit: 120, status: 'available' } },
  { key: 'item-borrowings', label: '物品借用', path: 'item-borrowings', category: '共享模块', description: '借用记录', previewFields: ['itemId', 'borrowerUserId', 'borrowAt', 'status'], template: { itemId: 'si_1', borrowAt: new Date().toISOString(), status: 'borrowing' } },

  { key: 'medication-reminders', label: '用药提醒', path: 'medication-reminders', category: '养老健康', description: '老人用药计划', previewFields: ['medicineName', 'dosage', 'remindAt', 'status'], template: { medicineName: '维生素D', dosage: '1片', remindAt: '08:30', frequency: 'daily', status: 'active' } },
  { key: 'health-reports', label: '健康报告', path: 'health-reports', category: '养老健康', description: '体征监测报告', previewFields: ['userId', 'reportDate', 'heartRate', 'bloodPressure'], template: { reportDate: '2026-02-13', heartRate: 72, bloodPressure: '120/80', bloodOxygen: 98, summary: '正常' } },
  { key: 'meal-menus', label: '助餐菜单', path: 'meal-menus', category: '养老健康', description: '助餐服务菜单', previewFields: ['title', 'price', 'calories', 'available'], template: { title: '低盐午餐', description: '少油少盐高纤维', price: 24, calories: 500, available: true } },
  { key: 'meal-orders', label: '助餐订单', path: 'meal-orders', category: '养老健康', description: '助餐下单记录', previewFields: ['menuId', 'userId', 'quantity', 'status'], template: { menuId: 'mm_1', quantity: 1, status: 'placed' } },
  { key: 'health-courses', label: '健康课程', path: 'health-courses', category: '养老健康', description: '课程发布', previewFields: ['title', 'instructor', 'startAt', 'capacity'], template: { title: '防跌倒训练', instructor: '李护士', startAt: new Date().toISOString(), durationMinutes: 60, capacity: 80 } },
  { key: 'course-enrollments', label: '课程报名', path: 'course-enrollments', category: '养老健康', description: '课程报名记录', previewFields: ['courseId', 'userId', 'status'], template: { courseId: 'hc_1', status: 'enrolled' } },
  { key: 'sos-contacts', label: '紧急联系人', path: 'sos-contacts', category: '养老健康', description: 'SOS 紧急联系人', previewFields: ['name', 'phoneNum', 'relation', 'userId'], template: { name: '家属联系人', phoneNum: '13700000003', relation: 'son' } },
];

const ManagerPage: React.FC = () => {
  const [category, setCategory] = useState<string>(RESOURCE_METAS[0].category);
  const [resourceKey, setResourceKey] = useState<string>(RESOURCE_METAS[0].key);
  const [keyword, setKeyword] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<Record<string, any>[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editorValue, setEditorValue] = useState('{}');
  const [editingId, setEditingId] = useState<string>('');

  const currentResource = useMemo(
    () => RESOURCE_METAS.find((item) => item.key === resourceKey) || RESOURCE_METAS[0],
    [resourceKey],
  );

  const categories = useMemo(
    () => Array.from(new Set(RESOURCE_METAS.map((item) => item.category))),
    [],
  );

  const resourceOptions = useMemo(
    () =>
      RESOURCE_METAS.filter((item) => item.category === category).map((item) => ({
        label: item.label,
        value: item.key,
      })),
    [category],
  );

  const loadData = async (nextPage = page, nextPageSize = pageSize, nextKeyword = keyword) => {
    try {
      setLoading(true);
      const result = await listResource(currentResource.path, {
        page: nextPage,
        pageSize: nextPageSize,
        keyword: nextKeyword || undefined,
      });
      setItems(result.rows.items);
      setTotal(result.rows.total);
    } catch (error: any) {
      message.error(error?.message || '加载失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setKeyword('');
  }, [resourceKey]);

  useEffect(() => {
    const first = RESOURCE_METAS.find((item) => item.category === category);
    if (first && first.key !== resourceKey) {
      setResourceKey(first.key);
    }
  }, [category, resourceKey]);

  useEffect(() => {
    loadData(1, pageSize, '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resourceKey]);

  const columns = useMemo<ProColumns<Record<string, any>>[]>(
    () => [
      {
        title: '#',
        valueType: 'indexBorder',
        width: 56,
      },
      {
        title: 'ID',
        dataIndex: 'id',
        width: 210,
        ellipsis: true,
      },
      ...currentResource.previewFields.map((field): ProColumns<Record<string, any>> => ({
        title: field,
        dataIndex: field,
        ellipsis: true,
        render: (_, record) => {
          const value = record[field];
          if (Array.isArray(value)) return JSON.stringify(value);
          if (value && typeof value === 'object') return JSON.stringify(value);
          if (typeof value === 'boolean') return <Tag color={value ? 'green' : 'default'}>{String(value)}</Tag>;
          return value ?? '-';
        },
      })),
      {
        title: 'updatedAt',
        dataIndex: 'updatedAt',
        width: 180,
      },
      {
        title: '操作',
        valueType: 'option',
        width: 160,
        render: (_, record) => [
          <Button
            key="edit"
            size="small"
            icon={<EditOutlined />}
            onClick={() => {
              setEditingId(record.id);
              const { id, createdAt, updatedAt, ...editable } = record;
              setEditorValue(JSON.stringify(editable, null, 2));
              setDrawerOpen(true);
            }}
          >
            编辑
          </Button>,
          <Popconfirm
            key="del"
            title="确认删除该记录吗？"
            onConfirm={async () => {
              try {
                await deleteResource(currentResource.path, record.id);
                message.success('删除成功');
                loadData();
              } catch (error: any) {
                message.error(error?.message || '删除失败');
              }
            }}
          >
            <Button size="small" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>,
        ],
      },
    ],
    [currentResource, message],
  );

  return (
    <PageContainer
      header={{
        title: '后端管理面板',
        subTitle: '基于 Ant Design Pro，直接管理你的 Express RESTful 接口',
      }}
    >
      <ProCard
        bordered
        style={{ marginBottom: 16 }}
        title="资源选择"
        extra={
          <Space>
            <Button
              icon={<PlusOutlined />}
              type="primary"
              onClick={() => {
                setEditingId('');
                setEditorValue(JSON.stringify(currentResource.template, null, 2));
                setDrawerOpen(true);
              }}
            >
              新增记录
            </Button>
            <Button icon={<ReloadOutlined />} onClick={() => loadData()}>
              刷新
            </Button>
          </Space>
        }
      >
        <Space direction="vertical" style={{ width: '100%' }} size={14}>
          <Segmented
            block
            options={categories}
            value={category}
            onChange={(val) => setCategory(String(val))}
          />
          <Select
            style={{ width: '100%' }}
            options={resourceOptions}
            value={resourceKey}
            onChange={(val) => setResourceKey(String(val))}
          />
          <Typography.Text type="secondary">{currentResource.description}</Typography.Text>
          <Typography.Text>
            当前资源路径：<Typography.Text code>/api/{currentResource.path}</Typography.Text>
          </Typography.Text>
        </Space>
      </ProCard>

      <ProTable<Record<string, any>>
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={items}
        search={false}
        toolBarRender={() => [
          <Input.Search
            key="keyword"
            allowClear
            placeholder="按关键字搜索"
            style={{ width: 280 }}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onSearch={(value) => {
              setKeyword(value);
              setPage(1);
              loadData(1, pageSize, value);
            }}
          />,
        ]}
        pagination={{
          current: page,
          pageSize,
          total,
          showSizeChanger: true,
          onChange: (nextPage, nextPageSize) => {
            setPage(nextPage);
            setPageSize(nextPageSize);
            loadData(nextPage, nextPageSize);
          },
        }}
      />

      <Drawer
        open={drawerOpen}
        title={editingId ? `编辑记录：${editingId}` : `新增记录：${currentResource.label}`}
        width={720}
        onClose={() => setDrawerOpen(false)}
        extra={
          <Space>
            <Button onClick={() => setDrawerOpen(false)}>取消</Button>
            <Button
              type="primary"
              onClick={async () => {
                try {
                  const payload = JSON.parse(editorValue);
                  if (editingId) {
                    await updateResource(currentResource.path, editingId, payload);
                    message.success('更新成功');
                  } else {
                    await createResource(currentResource.path, payload);
                    message.success('新增成功');
                  }
                  setDrawerOpen(false);
                  loadData();
                } catch (error: any) {
                  message.error(error?.message || '提交失败，请检查 JSON 格式');
                }
              }}
            >
              保存
            </Button>
          </Space>
        }
      >
        <Typography.Paragraph type="secondary">
          使用 JSON 编辑器可覆盖所有字段，适合快速教学演示与联调。
        </Typography.Paragraph>
        <Input.TextArea
          autoSize={{ minRows: 20, maxRows: 26 }}
          value={editorValue}
          onChange={(e) => setEditorValue(e.target.value)}
        />
      </Drawer>
    </PageContainer>
  );
};

export default ManagerPage;
