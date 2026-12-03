import { expect } from 'chai';
import { FalcorPubSubDataSource } from '../src/FalcorPubSubDataSource';

describe('FalcorPubSubDataSource request ids', () => {
    it('uses UUID v4 ids after upgrading uuid', () => {
        const messages = [];
        const emitter = {
            readyState: 'open',
            on() {},
            emit(event, data) { messages.push({ event, data }); },
            removeListener() {}
        };
        const source = new FalcorPubSubDataSource(emitter);
        source.get([['graph']]).subscribe(() => {});
        expect(messages).to.have.length(1);
        expect(messages[0].data.id).to.match(
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );
    });
});
