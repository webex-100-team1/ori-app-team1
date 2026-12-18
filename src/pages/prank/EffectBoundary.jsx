import { Component } from "react";

// 中の演出でエラーが起きたら、演出だけを消す。電卓やほかのページは動き続ける
class EffectBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default EffectBoundary;
