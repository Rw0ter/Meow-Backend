import { PageContainer, ProCard } from "@ant-design/pro-components";
import {
  Anchor,
  Alert,
  Button,
  Card,
  Col,
  Collapse,
  Descriptions,
  Empty,
  Input,
  Row,
  Space,
  Table,
  Tag,
  Tabs,
  Typography,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import React, { useEffect, useMemo, useState } from "react";
import { API_DOCS, type EndpointDoc, type FieldDoc, type ParamDoc } from "./spec";

const methodColors: Record<EndpointDoc["method"], string> = {
  GET: "blue",
  POST: "green",
  PUT: "orange",
  DELETE: "red",
};

const paramColumns: ColumnsType<ParamDoc> = [
  { title: "字段", dataIndex: "name", width: 170 },
  { title: "类型", dataIndex: "type", width: 110 },
  {
    title: "必填",
    dataIndex: "required",
    width: 90,
    render: (value: boolean) => (value ? <Tag color="error">是</Tag> : <Tag>否</Tag>),
  },
  { title: "说明", dataIndex: "description" },
  { title: "示例", dataIndex: "example", width: 260, ellipsis: true },
];

const responseColumns: ColumnsType<FieldDoc> = [
  { title: "字段", dataIndex: "name", width: 170 },
  { title: "类型", dataIndex: "type", width: 110 },
  { title: "说明", dataIndex: "description" },
];

function toCategoryId(value: string) {
  return `api-category-${value.replace(/\s+/g, "-").toLowerCase()}`;
}

function buildQueryString(query: ParamDoc[]) {
  if (!query.length) return "";
  const entries = query
    .filter((item) => item.example !== undefined && item.example !== "")
    .slice(0, 5)
    .map((item) => `${encodeURIComponent(item.name)}=${encodeURIComponent(item.example || "")}`);
  return entries.length ? `?${entries.join("&")}` : "";
}

function getStoredToken() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("backend_token") || "";
}

function buildCurl(endpoint: EndpointDoc) {
  const queryString = buildQueryString(endpoint.query);
  const url = `http://localhost:3000${endpoint.path.replace("{id}", "resource_id")}${queryString}`;
  const headers: string[] = [];
  endpoint.headers.forEach((header) => {
    if (header.name.toLowerCase() === "authorization") {
      headers.push(`-H "${header.name}: ${getStoredToken() || header.example || "<token>"}"`);
      return;
    }
    headers.push(`-H "${header.name}: ${header.example || "<value>"}"`);
  });

  if (endpoint.body.length && endpoint.requestExample) {
    const payload = JSON.stringify(endpoint.requestExample).replace(/"/g, '\\"');
    return `curl -X ${endpoint.method} "${url}" ${headers.join(" ")} -d "${payload}"`;
  }

  return `curl -X ${endpoint.method} "${url}" ${headers.join(" ")}`.trim();
}

function JsonBlock({ value }: { value: unknown }) {
  return (
    <pre
      style={{
        margin: 0,
        padding: 12,
        background: "#0b1020",
        color: "#d7e3ff",
        borderRadius: 8,
        overflowX: "auto",
        fontSize: 12,
      }}
    >
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <Typography.Paragraph copyable={{ text: code }} style={{ marginBottom: 0 }}>
      <pre
        style={{
          margin: 0,
          padding: 12,
          background: "#0b1020",
          color: "#d7e3ff",
          borderRadius: 8,
          overflowX: "auto",
          fontSize: 12,
          lineHeight: 1.5,
        }}
      >
        {code}
      </pre>
    </Typography.Paragraph>
  );
}

function ParamSection({ title, data }: { title: string; data: ParamDoc[] }) {
  return (
    <Card size="small" title={title} style={{ marginTop: 12 }}>
      {data.length ? (
        <Table<ParamDoc>
          size="small"
          rowKey="name"
          pagination={false}
          columns={paramColumns}
          dataSource={data}
        />
      ) : (
        <Typography.Text type="secondary">无</Typography.Text>
      )}
    </Card>
  );
}

type TesterResult = {
  status: number;
  ok: boolean;
  url: string;
  method: EndpointDoc["method"];
  elapsedMs: number;
  payload: unknown;
};

function buildDefaultPathParams(path: string): Record<string, string> {
  const result: Record<string, string> = {};
  const matches = path.matchAll(/\{([^}]+)\}/g);
  for (const match of matches) {
    result[match[1]] = "resource_id";
  }
  return result;
}

function buildDefaultHeaders(endpoint: EndpointDoc): Record<string, string> {
  const token = getStoredToken();
  const headers: Record<string, string> = {};
  endpoint.headers.forEach((item) => {
    if (item.name.toLowerCase() === "authorization") {
      headers[item.name] = token || item.example || "";
      return;
    }
    headers[item.name] = item.example || "";
  });
  return headers;
}

function buildDefaultFromParams(items: ParamDoc[]): Record<string, unknown> {
  const obj: Record<string, unknown> = {};
  items.forEach((item) => {
    if (typeof item.example !== "undefined" && item.example !== "") {
      obj[item.name] = item.example;
    }
  });
  return obj;
}

function parseJsonText(text: string, label: string) {
  if (!text.trim()) return {};
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch (_err) {
    throw new Error(`${label} 不是合法 JSON`);
  }
}

function toQueryString(obj: Record<string, unknown>) {
  const params = new URLSearchParams();
  Object.entries(obj).forEach(([key, value]) => {
    if (typeof value === "undefined" || value === null || value === "") return;
    params.append(key, String(value));
  });
  return params.toString();
}

function compactHeaders(headersObj: Record<string, unknown>) {
  const headers: Record<string, string> = {};
  Object.entries(headersObj).forEach(([key, value]) => {
    if (value === null || typeof value === "undefined" || value === "") return;
    headers[key] = String(value);
  });
  return headers;
}

function ensureAuthorization(headers: Record<string, string>) {
  const token = getStoredToken();
  const hasAuth = Object.keys(headers).some((key) => key.toLowerCase() === "authorization");
  if (!hasAuth && token) {
    headers.Authorization = token;
  }
  return headers;
}

function inferListPathForId(path: string) {
  const marker = "/{id}";
  const idx = path.indexOf(marker);
  if (idx === -1) return null;
  return path.slice(0, idx);
}

const BODY_METHODS = new Set(["POST", "PUT", "DELETE"]);

function OnlineTester({ endpoint }: { endpoint: EndpointDoc }) {
  const [pathParamsText, setPathParamsText] = useState("{}");
  const [headersText, setHeadersText] = useState("{}");
  const [queryText, setQueryText] = useState("{}");
  const [bodyText, setBodyText] = useState("{}");
  const [loading, setLoading] = useState(false);
  const [autoIdLoading, setAutoIdLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<TesterResult | null>(null);

  useEffect(() => {
    setPathParamsText(JSON.stringify(buildDefaultPathParams(endpoint.path), null, 2));
    setHeadersText(JSON.stringify(buildDefaultHeaders(endpoint), null, 2));
    setQueryText(JSON.stringify(buildDefaultFromParams(endpoint.query), null, 2));
    setBodyText(JSON.stringify(endpoint.requestExample || {}, null, 2));
    setError("");
    setResult(null);
  }, [endpoint]);

  const hasIdParam = endpoint.path.includes("{id}");

  const handleAutoFillId = async () => {
    if (!hasIdParam) return;

    try {
      setAutoIdLoading(true);
      setError("");

      const listPath = inferListPathForId(endpoint.path);
      if (!listPath) {
        throw new Error("无法推断列表接口，无法自动填充 {id}");
      }

      const headersObj = parseJsonText(headersText, "Header params");
      const headers = ensureAuthorization(compactHeaders(headersObj));
      const listUrl = `${listPath}?page=1&pageSize=1`;

      const response = await fetch(listUrl, { method: "GET", headers });
      const text = await response.text();

      let payload: any = null;
      try {
        payload = text ? JSON.parse(text) : null;
      } catch (_err) {
        payload = null;
      }

      if (!response.ok) {
        throw new Error(payload?.message || text || `HTTP ${response.status}`);
      }
      if (payload && typeof payload.code !== "undefined" && payload.code !== 200 && payload.code !== 0) {
        throw new Error(payload.message || "拉取列表失败");
      }

      const first = payload?.rows?.items?.[0] ?? payload?.rows?.[0] ?? null;
      const idValue = first?.id ?? first?._id;
      if (!idValue) {
        throw new Error("列表无数据或找不到 id，无法自动填充");
      }

      const pathParams = parseJsonText(pathParamsText, "Path params");
      pathParams.id = String(idValue);
      setPathParamsText(JSON.stringify(pathParams, null, 2));
      message.success("已从列表接口自动填充 id");
    } catch (err: any) {
      setError(err?.message || "自动填充 id 失败");
    } finally {
      setAutoIdLoading(false);
    }
  };

  const codeSnippets = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

    try {
      const pathParams = parseJsonText(pathParamsText, "Path params");
      const headersObj = parseJsonText(headersText, "Header params");
      const queryObj = parseJsonText(queryText, "Query params");
      const bodyObj = parseJsonText(bodyText, "Body params");

      const path = endpoint.path.replace(/\{([^}]+)\}/g, (_all, key) =>
        encodeURIComponent(String(pathParams[key] ?? `{${key}}`)),
      );
      const queryString = toQueryString(queryObj);
      const finalPath = queryString ? `${path}?${queryString}` : path;
      const url = `${origin}${finalPath}`;

      const headers = compactHeaders(headersObj);
      if (endpoint.authRequired) {
        const hasAuth = Object.keys(headers).some((key) => key.toLowerCase() === "authorization");
        if (!hasAuth) {
          headers.Authorization = getStoredToken() || "<token>";
        }
      }

      let authValue = "";
      const headersWithoutAuth: Record<string, string> = {};
      Object.entries(headers).forEach(([key, value]) => {
        if (key.toLowerCase() === "authorization") {
          authValue = value;
          return;
        }
        headersWithoutAuth[key] = value;
      });
      if (!authValue && endpoint.authRequired) {
        authValue = getStoredToken() || "<token>";
      }

      const tokenLine = authValue ? `const token = ${JSON.stringify(authValue)};\n` : "";
      const headersForCode = authValue ? { ...headersWithoutAuth, Authorization: "TOKEN_PLACEHOLDER" } : headersWithoutAuth;
      const headersJson = JSON.stringify(headersForCode, null, 2).replace(/\"TOKEN_PLACEHOLDER\"/g, "token");

      const hasBody = BODY_METHODS.has(endpoint.method) && bodyObj && Object.keys(bodyObj).length > 0;
      const bodyJson = JSON.stringify(bodyObj, null, 2);
      const dataLine = hasBody ? `const data = ${bodyJson};\n` : "";

      const fetchCode =
        `const url = ${JSON.stringify(url)};\n` +
        tokenLine +
        dataLine +
        `const headers = ${headersJson};\n\n` +
        `fetch(url, {\n` +
        `  method: ${JSON.stringify(endpoint.method)},\n` +
        `  headers,\n` +
        (hasBody ? `  body: JSON.stringify(data),\n` : "") +
        `})\n` +
        `  .then((res) => res.json())\n` +
        `  .then((data) => console.log(data))\n` +
        `  .catch((err) => console.error(err));\n`;

      const uniCode =
        `const url = ${JSON.stringify(url)};\n` +
        tokenLine +
        dataLine +
        `const header = ${headersJson};\n\n` +
        `uni.request({\n` +
        `  url,\n` +
        `  method: ${JSON.stringify(endpoint.method)},\n` +
        `  header,\n` +
        (hasBody ? `  data,\n` : "") +
        `  success: (res) => {\n` +
        `    console.log(res.data);\n` +
        `  },\n` +
        `  fail: (err) => {\n` +
        `    console.error(err);\n` +
        `  },\n` +
        `});\n`;

      const muiCode =
        `const url = ${JSON.stringify(url)};\n` +
        tokenLine +
        dataLine +
        `const headers = ${headersJson};\n\n` +
        `mui.ajax(url, {\n` +
        `  dataType: "json",\n` +
        `  type: ${JSON.stringify(endpoint.method)},\n` +
        `  headers,\n` +
        (hasBody ? `  data: JSON.stringify(data),\n` : "") +
        `  success: function (data) {\n` +
        `    console.log(data);\n` +
        `  },\n` +
        `  error: function (xhr, type, errorThrown) {\n` +
        `    console.error(type, errorThrown);\n` +
        `  },\n` +
        `});\n`;

      return { fetchCode, uniCode, muiCode };
    } catch (err: any) {
      const msg = err?.message || "Invalid JSON in params.";
      const placeholder = `// ${msg}\n// Fix Path/Header/Query/Body JSON in the online tester, then copy again.`;
      return { fetchCode: placeholder, uniCode: placeholder, muiCode: placeholder };
    }
  }, [endpoint, pathParamsText, headersText, queryText, bodyText]);

  const handleSend = async () => {
    try {
      setLoading(true);
      setError("");
      const started = Date.now();

      const pathParams = parseJsonText(pathParamsText, "Path 参数");
      const headersObj = parseJsonText(headersText, "Header 参数");
      const queryObj = parseJsonText(queryText, "Query 参数");
      const bodyObj = parseJsonText(bodyText, "Body 参数");

      const path = endpoint.path.replace(/\{([^}]+)\}/g, (_all, key) =>
        encodeURIComponent(String(pathParams[key] ?? `{${key}}`)),
      );
      const queryString = toQueryString(queryObj);
      const finalUrl = queryString ? `${path}?${queryString}` : path;

      const headers = compactHeaders(headersObj);

      const init: RequestInit = {
        method: endpoint.method,
        headers,
      };

      if (BODY_METHODS.has(endpoint.method)) {
        init.body = JSON.stringify(bodyObj);
      }

      const response = await fetch(finalUrl, init);
      const elapsedMs = Date.now() - started;

      let payload: unknown;
      const text = await response.text();
      try {
        payload = text ? JSON.parse(text) : null;
      } catch (_err) {
        payload = { raw: text };
      }

      setResult({
        status: response.status,
        ok: response.ok,
        url: finalUrl,
        method: endpoint.method,
        elapsedMs,
        payload,
      });
    } catch (err: any) {
      setError(err?.message || "请求失败");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card size="small" title="在线测试接口">
      <Space direction="vertical" style={{ width: "100%" }} size={10}>
        <Alert
          type="info"
          showIcon
          message="可在线调试"
          description="支持手动填写 path/query/header/body，点击发送后实时查看响应。"
        />

        <Descriptions
          size="small"
          bordered
          column={2}
          items={[
            { key: "method", label: "方法", children: <Tag color={methodColors[endpoint.method]}>{endpoint.method}</Tag> },
            { key: "path", label: "路径模板", children: <Typography.Text code>{endpoint.path}</Typography.Text> },
          ]}
        />

        <Typography.Text strong>Path 参数（JSON）</Typography.Text>
        {hasIdParam ? (
          <Button size="small" loading={autoIdLoading} onClick={handleAutoFillId}>
            从列表接口自动拉取可用 ID
          </Button>
        ) : null}
        <Input.TextArea value={pathParamsText} onChange={(e) => setPathParamsText(e.target.value)} autoSize={{ minRows: 2, maxRows: 8 }} />

        <Typography.Text strong>Header（JSON）</Typography.Text>
        <Input.TextArea value={headersText} onChange={(e) => setHeadersText(e.target.value)} autoSize={{ minRows: 3, maxRows: 10 }} />

        <Typography.Text strong>Query（JSON）</Typography.Text>
        <Input.TextArea value={queryText} onChange={(e) => setQueryText(e.target.value)} autoSize={{ minRows: 2, maxRows: 8 }} />

        <Typography.Text strong>Body（JSON）</Typography.Text>
        <Input.TextArea value={bodyText} onChange={(e) => setBodyText(e.target.value)} autoSize={{ minRows: 4, maxRows: 14 }} />

        <Space>
          <Button type="primary" loading={loading} onClick={handleSend}>
            发送请求
          </Button>
          <Button
            onClick={() => {
              setPathParamsText(JSON.stringify(buildDefaultPathParams(endpoint.path), null, 2));
              setHeadersText(JSON.stringify(buildDefaultHeaders(endpoint), null, 2));
              setQueryText(JSON.stringify(buildDefaultFromParams(endpoint.query), null, 2));
              setBodyText(JSON.stringify(endpoint.requestExample || {}, null, 2));
              setError("");
              setResult(null);
            }}
          >
            重置参数
          </Button>
        </Space>

        <Collapse
          size="small"
          items={[
            {
              key: "code-snippets",
              label: "复制示例代码（fetch / uni.request / mui.ajax，自动带 Authorization）",
              children: (
                <Tabs
                  size="small"
                  items={[
                    { key: "fetch", label: "fetch", children: <CodeBlock code={codeSnippets.fetchCode} /> },
                    { key: "uni", label: "uni.request", children: <CodeBlock code={codeSnippets.uniCode} /> },
                    { key: "mui", label: "mui.ajax", children: <CodeBlock code={codeSnippets.muiCode} /> },
                  ]}
                />
              ),
            },
          ]}
        />

        {error ? <Alert type="error" showIcon message={error} /> : null}

        {result ? (
          <Card
            type="inner"
            size="small"
            title={
              <Space>
                <Tag color={result.ok ? "success" : "error"}>{result.status}</Tag>
                <Typography.Text code>{result.method}</Typography.Text>
                <Typography.Text code>{result.url}</Typography.Text>
                <Tag>{result.elapsedMs} ms</Tag>
              </Space>
            }
          >
            <JsonBlock value={result.payload} />
          </Card>
        ) : null}
      </Space>
    </Card>
  );
}

function EndpointDetail({ endpoint }: { endpoint: EndpointDoc }) {
  return (
    <Space direction="vertical" style={{ width: "100%" }} size={12}>
      <Descriptions
        bordered
        size="small"
        column={2}
        items={[
          { key: "path", label: "接口地址", children: <Typography.Text code>{endpoint.path}</Typography.Text> },
          { key: "method", label: "请求方式", children: <Tag color={methodColors[endpoint.method]}>{endpoint.method}</Tag> },
          {
            key: "auth",
            label: "鉴权要求",
            children: endpoint.authRequired ? <Tag color="processing">需要 Authorization</Tag> : <Tag>公开接口</Tag>,
          },
          { key: "summary", label: "接口说明", span: 2, children: endpoint.summary },
        ]}
      />

      <ParamSection title="Header 参数" data={endpoint.headers} />
      <ParamSection title="Query 参数" data={endpoint.query} />
      <ParamSection title="Body 参数" data={endpoint.body} />

      <OnlineTester endpoint={endpoint} />

      <Card size="small" title="请求示例">
        <Typography.Paragraph style={{ marginBottom: 8 }}>
          <Typography.Text strong>cURL：</Typography.Text>
        </Typography.Paragraph>
        <Typography.Paragraph copyable={{ text: buildCurl(endpoint) }}>
          <Typography.Text code>{buildCurl(endpoint)}</Typography.Text>
        </Typography.Paragraph>
        {endpoint.requestExample ? (
          <>
            <Typography.Paragraph style={{ marginBottom: 8 }}>
              <Typography.Text strong>Body JSON：</Typography.Text>
            </Typography.Paragraph>
            <JsonBlock value={endpoint.requestExample} />
          </>
        ) : null}
      </Card>

      <Card size="small" title="返回示例（成功）">
        <JsonBlock value={endpoint.successExample} />
      </Card>

      <Card size="small" title="返回示例（失败）">
        {endpoint.failureExamples.length ? (
          <Space direction="vertical" style={{ width: "100%" }} size={10}>
            {endpoint.failureExamples.map((item) => (
              <Card key={item.title} type="inner" size="small" title={item.title}>
                <JsonBlock value={item.payload} />
              </Card>
            ))}
          </Space>
        ) : (
          <Typography.Text type="secondary">该接口无单独失败示例</Typography.Text>
        )}
      </Card>

      <Card size="small" title="返回字段说明">
        <Table<FieldDoc>
          size="small"
          rowKey="name"
          pagination={false}
          columns={responseColumns}
          dataSource={endpoint.responseFields}
        />
      </Card>
    </Space>
  );
}

const ApiDocsPage: React.FC = () => {
  const [keyword, setKeyword] = useState("");

  const filteredEndpoints = useMemo(() => {
    const input = keyword.trim().toLowerCase();
    if (!input) return API_DOCS;
    return API_DOCS.filter((item) => {
      const target = `${item.title} ${item.path} ${item.method} ${item.summary} ${item.category}`.toLowerCase();
      return target.includes(input);
    });
  }, [keyword]);

  const groupedEndpoints = useMemo(() => {
    return filteredEndpoints.reduce<Record<string, EndpointDoc[]>>((acc, endpoint) => {
      if (!acc[endpoint.category]) {
        acc[endpoint.category] = [];
      }
      acc[endpoint.category].push(endpoint);
      return acc;
    }, {});
  }, [filteredEndpoints]);

  const categories = Object.keys(groupedEndpoints);

  return (
    <PageContainer
      header={{
        title: "接口文档中心",
        subTitle: "支持在线调试：可自定义参数并直接发送请求",
      }}
    >
      <Row gutter={16}>
        <Col xs={24} lg={18}>
          <Space direction="vertical" style={{ width: "100%" }} size={16}>
            <Alert
              type="info"
              showIcon
              message="统一返回规范"
              description={
                <Typography.Text>
                  所有接口统一返回 <Typography.Text code>{'{ code, message, rows }'}</Typography.Text>，业务数据固定在{" "}
                  <Typography.Text code>rows</Typography.Text>。
                </Typography.Text>
              }
            />

            <ProCard bordered>
              <Input.Search
                allowClear
                placeholder="搜索接口（方法、路径、标题、分类）"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
              />
            </ProCard>

            {categories.length ? (
              categories.map((category) => (
                <Card key={category} id={toCategoryId(category)} title={`${category}（${groupedEndpoints[category].length}）`}>
                  <Collapse
                    items={groupedEndpoints[category].map((endpoint) => ({
                      key: endpoint.id,
                      label: (
                        <Space wrap>
                          <Tag color={methodColors[endpoint.method]}>{endpoint.method}</Tag>
                          <Typography.Text code>{endpoint.path}</Typography.Text>
                          <span>{endpoint.title}</span>
                        </Space>
                      ),
                      children: <EndpointDetail endpoint={endpoint} />,
                    }))}
                  />
                </Card>
              ))
            ) : (
              <Card>
                <Empty description="没有匹配的接口" />
              </Card>
            )}
          </Space>
        </Col>

        <Col xs={0} lg={6}>
          <Card title="文档分类导航">
            <Anchor
              items={categories.map((category) => ({
                key: category,
                href: `#${toCategoryId(category)}`,
                title: `${category} (${groupedEndpoints[category].length})`,
              }))}
            />
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default ApiDocsPage;
