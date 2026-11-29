const nodes = [
  { x: 64, y: 16, size: "s", label: "IoT" },
  { x: 74, y: 82, size: "m", label: "WSN" },
  { x: 71, y: 44, size: "s", label: "TCP" },
  { x: 80, y: 19, size: "l", label: "SDN" },
  { x: 65, y: 64, size: "s", label: "MQTT" },
  { x: 91, y: 32, size: "m", label: "HUST" },
  { x: 90, y: 70, size: "s", label: "SIM" },
];

export default function NetworkField() {
  return (
    <div className="network-field" aria-hidden="true">
      <div className="mesh-plane" />
      <div className="signal-line signal-line-one" />
      <div className="signal-line signal-line-two" />
      <div className="signal-line signal-line-three" />
      {nodes.map((node, index) => (
        <span
          className={`network-node network-node-${node.size}`}
          style={{ "--x": `${node.x}%`, "--y": `${node.y}%`, "--delay": `${index * 0.4}s` }}
          key={node.label}
        >
          <span>{node.label}</span>
        </span>
      ))}
    </div>
  );
}
