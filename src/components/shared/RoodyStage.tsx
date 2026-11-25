import type { ReactNode } from "react";
import { useRoodyController } from "../roody-stage/useRoodyController";
import { useRoodyScrollTrigger } from "../roody-stage/useRoodyScrollTrigger";
import { RoodyPlayContext } from "../roody-stage/RoodyPlayContext";
import RoodyActor from "../roody-stage/RoodyActor";

const RoodyStage = ({ children }: { children: ReactNode }) => {
  const controller = useRoodyController();
  useRoodyScrollTrigger({
    containerRef: controller.containerRef,
    ...controller.refs,
    startAtButton: controller.startAtButton,
    hopTo: controller.hopTo,
  });

  return (
    <RoodyPlayContext.Provider value={controller.play}>
      <div ref={controller.containerRef} className="relative">
        {children}
        {controller.position && (
          <RoodyActor
            key={controller.resetKey}
            position={controller.position}
            moving={controller.moving}
            animation={controller.animation}
            atStartButton={controller.atStartButton}
            onMoveComplete={controller.onMoveComplete}
            onAnimationEnd={controller.onAnimationEnd}
          />
        )}
      </div>
    </RoodyPlayContext.Provider>
  );
};

export default RoodyStage;
