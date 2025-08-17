import {
  StarOutlined,
  CloudOutlined,
  WarningOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  LineChartOutlined,
  AlertOutlined,
  ReloadOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  RiseOutlined,
  FallOutlined,
  BulbOutlined,
  ExclamationCircleOutlined
} from "@ant-design/icons";


export const GlobalIcons = (styles?: React.CSSProperties) => {
  return {
    star: <StarOutlined style={styles} />,
    cloud: <CloudOutlined style={styles} />,
    warning: <WarningOutlined style={styles} />,
    team: <TeamOutlined style={styles} />,
    clock: <ClockCircleOutlined style={styles} />,
    lineChart: <LineChartOutlined style={styles} />,
    alert: <AlertOutlined style={styles} />,
    reload: <ReloadOutlined style={styles} />,
    environment: <EnvironmentOutlined style={styles} />,
    file: <FileTextOutlined style={styles} />,
    rise: <RiseOutlined style={styles} />,
    fall: <FallOutlined style={styles} />,
    bulb: <BulbOutlined style={styles} />,
    exclamationCircle: <ExclamationCircleOutlined style={styles} />
  };
}
