import React from "react";

class Timer extends React.Component {
    state = {
        count: 0
    };

    componentDidMount() {
        setInterval(() => {
            this.setState({
                count: this.state.count + 1
            });
        }, 1000);
    }

    render() {
        return (
            <div>
                <h2>Timer: {this.state.count}</h2>
            </div>
        );
    }
}

export default Timer;