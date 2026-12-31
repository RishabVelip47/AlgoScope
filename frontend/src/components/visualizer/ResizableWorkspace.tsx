
import { useState, type ReactNode } from "react";
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";
import {
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
} from "lucide-react";

import "./ResizableWorkspace.css";

interface ResizableWorkspaceProps {
  visualization: ReactNode;
  controls: ReactNode;
  code: ReactNode;
  variables: ReactNode;
  operation: ReactNode;
}

export default function ResizableWorkspace({
  visualization,
  controls,
  code,
  variables,
  operation,
}: ResizableWorkspaceProps) {
  const [inspectorVisible, setInspectorVisible] = useState(true);
  const [layoutVersion, setLayoutVersion] = useState(0);

  const resetLayout = () => {
    setLayoutVersion((version) => version + 1);
    setInspectorVisible(true);
  };

  return (
    <div className="workspace-shell">
      <div className="workspace-toolbar">
        <div className="workspace-toolbar-title">
          <span className="workspace-status-dot" />
          WORKSPACE
        </div>

        <div className="workspace-toolbar-actions">
          <button
            className="workspace-tool-button"
            onClick={() => setInspectorVisible((visible) => !visible)}
          >
            {inspectorVisible ? (
              <PanelRightClose size={15} />
            ) : (
              <PanelRightOpen size={15} />
            )}
            {inspectorVisible ? "Hide Inspector" : "Show Inspector"}
          </button>

          <button
            className="workspace-tool-button"
            onClick={resetLayout}
          >
            <RotateCcw size={15} />
            Reset Layout
          </button>
        </div>
      </div>

      <div className="resizable-workspace">
        <PanelGroup
          key={layoutVersion}
          direction="horizontal"
          autoSaveId="algoscope-main-layout"
        >
          <Panel
            defaultSize={inspectorVisible ? 68 : 100}
            minSize={35}
            className="workspace-panel"
          >
            <PanelGroup direction="vertical">
              <Panel defaultSize={78} minSize={35}>
                <div className="workspace-panel-content visualization-pane">
                  {visualization}
                </div>
              </Panel>

              <PanelResizeHandle className="resize-handle horizontal-handle">
                <div className="resize-handle-grip" />
              </PanelResizeHandle>

              <Panel defaultSize={22} minSize={12}>
                <div className="workspace-panel-content controls-pane">
                  {controls}
                </div>
              </Panel>
            </PanelGroup>
          </Panel>

          {inspectorVisible && (
            <>
              <PanelResizeHandle className="resize-handle vertical-handle">
                <div className="resize-handle-grip" />
              </PanelResizeHandle>

              <Panel
                defaultSize={32}
                minSize={20}
                maxSize={55}
                className="workspace-panel"
              >
                <PanelGroup direction="vertical">
                  <Panel defaultSize={45} minSize={15}>
                    <div className="workspace-panel-content">
                      {code}
                    </div>
                  </Panel>

                  <PanelResizeHandle className="resize-handle horizontal-handle">
                    <div className="resize-handle-grip" />
                  </PanelResizeHandle>

                  <Panel defaultSize={30} minSize={15}>
                    <div className="workspace-panel-content">
                      {variables}
                    </div>
                  </Panel>

                  <PanelResizeHandle className="resize-handle horizontal-handle">
                    <div className="resize-handle-grip" />
                  </PanelResizeHandle>

                  <Panel defaultSize={25} minSize={15}>
                    <div className="workspace-panel-content">
                      {operation}
                    </div>
                  </Panel>
                </PanelGroup>
              </Panel>
            </>
          )}
        </PanelGroup>
      </div>
    </div>
  );
}
